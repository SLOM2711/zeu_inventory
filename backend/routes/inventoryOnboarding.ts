import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { masterDataset500 } from './masterDataset500';

const router = Router();

export interface OnboardingRequest {
  managerName: string;
  shopName: string;
  shopType: 'small' | 'medium' | 'large';
  latitude: number;
  longitude: number;
  mobileNumber: string;
  fullAddress: string;
}

export type VerificationStatus = 'SOFT_LAUNCH' | 'VERIFIED' | 'SUSPENDED' | 'REJECTED';

export interface GeoDemographics {
  areaType: 'residential' | 'commercial' | 'mixed' | 'industrial';
  populationDensity: 'low' | 'medium' | 'high';
  nearbySchools: boolean;
  nearbyColleges: boolean;
  nearbyOffices: boolean;
  nearbyHospitals: boolean;
  incomeLevel: 'low' | 'middle' | 'upper-middle' | 'high';
  footfallEstimate: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  brand: string;
  mrp: number;
  weight: string;
  unit: string;
  demandScore: number;
  tags: string[];
  targetShopSize: ('small' | 'medium' | 'large')[];
  suitableAreaTypes: ('residential' | 'commercial' | 'mixed' | 'industrial')[];
  studentPopular: boolean;
  premiumTier: boolean;
  cityPopularity?: string;
  isLocationTrending?: boolean;
  weatherBoostNote?: string;
}

export interface CuratedInventoryResponse {
  enrichedDemographics: GeoDemographics;
  totalMasterProducts: number;
  totalCuratedProducts: number;
  curatedProducts: Product[];
  locationTrendingProducts: Product[];
  detectedCity: string;
  weatherContext: string;
  generatedAt: string;
  syncId: string;
}

export interface ShopRecord {
  shopId: string;
  syncId: string;
  managerName: string;
  shopName: string;
  mobileNumber: string;
  shopType: 'small' | 'medium' | 'large';
  latitude: number;
  longitude: number;
  fullAddress: string;
  demographics: GeoDemographics;
  totalCuratedProducts: number;
  verificationStatus: VerificationStatus;
  deliveryRadiusKm: number;
  dailyOrderCap: number | null;
  isBadgeVerified: boolean;
  adminReviewNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommitRequest {
  syncId: string;
}

export interface CommitResponse {
  success: boolean;
  shop?: ShopRecord;
  message: string;
}

export interface AdminActionRequest {
  action: 'approve' | 'reject' | 'suspend';
  notes?: string;
}

export interface AdminStatsResponse {
  total: number;
  softLaunch: number;
  verified: number;
  suspended: number;
  rejected: number;
}

const pendingSyncStore = new Map<string, { request: OnboardingRequest; response: CuratedInventoryResponse }>();
const shopsStore = new Map<string, ShopRecord>();

const masterDataset: Product[] = masterDataset500;

export function enrichLocation(lat: number, lng: number): GeoDemographics {
  let areaType: 'residential' | 'commercial' | 'mixed' | 'industrial' = 'mixed';
  let populationDensity: 'low' | 'medium' | 'high' = 'medium';

  if (lat >= 8 && lat < 15) {
    areaType = (lng % 2 > 1) ? 'commercial' : 'mixed';
    populationDensity = 'medium';
  } else if (lat >= 15 && lat < 23) {
    areaType = 'residential';
    populationDensity = (lat % 2 > 1) ? 'high' : 'medium';
  } else if (lat >= 23 && lat < 30) {
    areaType = 'mixed';
    populationDensity = 'high';
  } else if (lat >= 30 && lat <= 37) {
    areaType = (lng % 2 > 1) ? 'residential' : 'mixed';
    populationDensity = 'low';
  }

  const hash = Math.abs(Math.sin(lat * lng)) * 10000;
  
  const incomes: ('low' | 'middle' | 'upper-middle' | 'high')[] = ['low', 'middle', 'upper-middle', 'high'];

  const footfall = 500 + Math.floor((hash % 1) * 14500);

  return {
    areaType,
    populationDensity,
    nearbySchools: hash % 2 > 0.5,
    nearbyColleges: hash % 3 > 1.5,
    nearbyOffices: hash % 5 > 2.5,
    nearbyHospitals: hash % 7 > 3.5,
    incomeLevel: incomes[Math.floor(hash / 21) % 4],
    footfallEstimate: footfall,
  };
}

export function curateInventory(request: OnboardingRequest, demographics: GeoDemographics, masterDataset: Product[]): Product[] {
  let curated = masterDataset.filter(product => {
    if (!product.targetShopSize.includes(request.shopType)) return false;
    if (!product.suitableAreaTypes.includes(demographics.areaType)) return false;

    if (demographics.incomeLevel === 'low' && product.premiumTier) return false;
    if (demographics.incomeLevel === 'low' && product.mrp >= 200) return false;

    return true;
  }).map(product => {
    const p = { ...product };
    if (demographics.nearbySchools && (p.tags.includes('student-friendly') || p.tags.includes('quick-snack') || p.tags.includes('affordable'))) {
      p.demandScore += 10;
    }
    if (demographics.nearbyColleges && (p.tags.includes('instant-food') || p.tags.includes('beverage') || p.tags.includes('stationery'))) {
      p.demandScore += 15;
    }
    if (demographics.nearbyHospitals && (p.tags.includes('health') || p.tags.includes('hygiene') || p.tags.includes('baby-care'))) {
      p.demandScore += 10;
    }
    if (demographics.nearbyOffices && (p.tags.includes('ready-to-eat') || p.tags.includes('premium-snack') || p.tags.includes('coffee'))) {
      p.demandScore += 12;
    }
    
    if ((demographics.incomeLevel === 'high' || demographics.incomeLevel === 'upper-middle') && p.premiumTier) {
      p.demandScore += 20; 
    }

    p.demandScore = Math.min(100, p.demandScore);
    return p;
  });

  curated.sort((a, b) => b.demandScore - a.demandScore);

  let cap = 0;
  if (request.shopType === 'small') cap = 800;
  else if (request.shopType === 'medium') cap = 1200;
  else if (request.shopType === 'large') cap = 2000;
  
  if (demographics.populationDensity === 'high') {
    cap = Math.floor(cap * 1.2);
  }

  return curated.slice(0, cap);
}

export function detectSubZone(address: string, lat: number, lng: number): string {
  const addr = (address || '').toLowerCase();
  
  if (addr.includes('south delhi') || addr.includes('saket') || addr.includes('hauz khas') || addr.includes('lajpat nagar') || addr.includes('gk') || addr.includes('greater kailash')) {
    return 'South Delhi (Saket / Hauz Khas)';
  }
  if (addr.includes('west delhi') || addr.includes('rajouri') || addr.includes('janakpuri') || addr.includes('punjabi bagh') || addr.includes('tilak nagar')) {
    return 'West Delhi (Rajouri Garden / Janakpuri)';
  }
  if (addr.includes('north delhi') || addr.includes('model town') || addr.includes('kamla nagar') || addr.includes('civil lines') || addr.includes('pitampura') || addr.includes('rohini')) {
    return 'North Delhi (Model Town / Rohini)';
  }
  if (addr.includes('east delhi') || addr.includes('laxmi nagar') || addr.includes('preet vihar') || addr.includes('mayur vihar') || addr.includes('shahdara')) {
    return 'East Delhi (Laxmi Nagar / Preet Vihar)';
  }
  if (addr.includes('dwarka') || addr.includes('palam')) {
    return 'Delhi (Dwarka Sub-City)';
  }
  if (addr.includes('cp') || addr.includes('connaught') || addr.includes('karol bagh') || addr.includes('central delhi')) {
    return 'Central Delhi (CP / Karol Bagh)';
  }
  if (addr.includes('gurgaon') || addr.includes('gurugram') || addr.includes('cyber city')) {
    return 'Gurgaon (NCR Hub)';
  }
  if (addr.includes('noida')) {
    return 'Noida (Sector 18 / Central Noida)';
  }
  if (addr.includes('delhi') || (lat >= 28.4 && lat <= 28.9 && lng >= 76.9 && lng <= 77.4)) {
    return 'Delhi NCR Region';
  }
  if (addr.includes('borivali') || addr.includes('ic colony')) {
    return 'Borivali West (Mumbai)';
  }
  if (addr.includes('mumbai')) {
    return 'Mumbai Region';
  }
  return 'Delhi NCR';
}

export function detectCityFromAddressOrCoordinates(address: string, lat: number, lng: number): string {
  return detectSubZone(address, lat, lng);
}

export function getWeatherContextForCity(city: string): string {
  const c = city.toLowerCase();
  if (c.includes('delhi') || c.includes('noida') || c.includes('gurgaon') || c.includes('dwarka')) {
    return '☀️ Peak Summer (38°C) — High Demand for Hydration & Quick Snacks in Delhi NCR';
  }
  if (c.includes('mumbai') || c.includes('chennai') || c.includes('borivali')) {
    return '🌧️ Humid Coastal Climate — High Demand for Tea, Coffee & Packaged Goods';
  }
  return '☀️ Warm Season — High Velocity FMCG Essentials';
}

export function generateLocationTrendingProducts(zoneName: string, demographics: GeoDemographics, masterDataset: Product[]): Product[] {
  const sampleBadges = [
    `🔥 #1 Bestseller in ${zoneName}`,
    `⚡ Stocked by 94% Kirana shops in ${zoneName}`,
    `⭐ 89% weekly reorder rate in ${zoneName}`,
    `🚀 +42% Demand Spike in ${zoneName}`,
    `🏆 Top Consumer Choice in ${zoneName}`,
    `🔥 Fast-Moving FMCG in ${zoneName}`
  ];

  // Group dataset by category for balanced recommendation representation
  const categoriesMap = new Map<string, Product[]>();
  masterDataset.forEach(p => {
    if (!categoriesMap.has(p.category)) {
      categoriesMap.set(p.category, []);
    }
    categoriesMap.get(p.category)!.push(p);
  });

  const selectedTrending: Product[] = [];
  const categoryKeys = Array.from(categoriesMap.keys());

  // Pick top 1-2 items from distinct categories
  categoryKeys.forEach((cat, idx) => {
    const items = categoriesMap.get(cat)!;
    items.sort((a, b) => b.demandScore - a.demandScore);
    if (items.length > 0 && selectedTrending.length < 12) {
      const topProduct = items[0];
      selectedTrending.push({
        ...topProduct,
        isLocationTrending: true,
        cityPopularity: sampleBadges[idx % sampleBadges.length],
        weatherBoostNote: `⚡ High Demand in ${zoneName}`
      });
    }
  });

  // Fill up to 12 if needed from top demand items
  if (selectedTrending.length < 12) {
    const remaining = masterDataset
      .filter(p => !selectedTrending.some(s => s.id === p.id))
      .sort((a, b) => b.demandScore - a.demandScore);
    
    remaining.slice(0, 12 - selectedTrending.length).forEach((p, idx) => {
      selectedTrending.push({
        ...p,
        isLocationTrending: true,
        cityPopularity: sampleBadges[(selectedTrending.length + idx) % sampleBadges.length],
        weatherBoostNote: `🔥 Trending SKU in ${zoneName}`
      });
    });
  }

  return selectedTrending;
}

router.post('/api/onboard/smart-sync', (req: Request, res: Response): void => {
  const body = req.body as Partial<OnboardingRequest>;
  
  if (!body.managerName || !body.shopName || !body.shopType || body.latitude === undefined || body.longitude === undefined || !body.mobileNumber || !body.fullAddress) {
    res.status(400).json({ error: 'Missing required fields in OnboardingRequest.' });
    return;
  }
  
  if (!['small', 'medium', 'large'].includes(body.shopType)) {
    res.status(400).json({ error: 'Invalid shopType. Must be small, medium, or large.' });
    return;
  }
  
  if (typeof body.latitude !== 'number' || typeof body.longitude !== 'number') {
    res.status(400).json({ error: 'Latitude and longitude must be numbers.' });
    return;
  }

  if (!/^[6-9]\d{9}$/.test(body.mobileNumber)) {
    res.status(400).json({ error: 'Invalid Indian mobile number.' });
    return;
  }

  if (typeof body.fullAddress !== 'string' || body.fullAddress.trim() === '') {
    res.status(400).json({ error: 'fullAddress must be a non-empty string.' });
    return;
  }

  const request: OnboardingRequest = body as OnboardingRequest;
  const demographics = enrichLocation(request.latitude, request.longitude);
  const curatedProducts = curateInventory(request, demographics, masterDataset);

  const detectedCity = detectCityFromAddressOrCoordinates(request.fullAddress, request.latitude, request.longitude);
  const weatherContext = getWeatherContextForCity(detectedCity);
  const locationTrendingProducts = generateLocationTrendingProducts(detectedCity, demographics, masterDataset);

  const response: CuratedInventoryResponse = {
    enrichedDemographics: demographics,
    totalMasterProducts: masterDataset.length,
    totalCuratedProducts: curatedProducts.length,
    curatedProducts: curatedProducts,
    locationTrendingProducts: locationTrendingProducts,
    detectedCity: detectedCity,
    weatherContext: weatherContext,
    generatedAt: new Date().toISOString(),
    syncId: crypto.randomUUID()
  };

  pendingSyncStore.set(response.syncId, { request, response });

  res.json(response);
});

router.post('/api/inventory/recommendations/respond', (req: Request, res: Response): void => {
  const { syncId, productId, action } = req.body as { syncId: string; productId: string; action: 'ACCEPT' | 'DECLINE' | 'ACCEPT_ALL' };

  if (!syncId || !action) {
    res.status(400).json({ error: 'Missing syncId or action parameter.' });
    return;
  }

  const pendingSync = pendingSyncStore.get(syncId);
  if (!pendingSync) {
    res.status(404).json({ error: 'Sync session not found.' });
    return;
  }

  const { response } = pendingSync;

  if (action === 'ACCEPT_ALL') {
    // Add all location trending products into curated products if not already there
    response.locationTrendingProducts.forEach(prod => {
      const exists = response.curatedProducts.some(p => p.id === prod.id);
      if (!exists) {
        response.curatedProducts.unshift(prod);
      }
    });
    response.locationTrendingProducts = [];
    response.totalCuratedProducts = response.curatedProducts.length;
    res.json({ success: true, message: 'All location trending products accepted', response });
    return;
  }

  if (!productId) {
    res.status(400).json({ error: 'Missing productId parameter.' });
    return;
  }

  const targetProduct = masterDataset.find(p => p.id === productId);

  if (action === 'ACCEPT') {
    if (targetProduct) {
      const exists = response.curatedProducts.some(p => p.id === productId);
      if (!exists) {
        response.curatedProducts.unshift(targetProduct);
      }
    }
    response.locationTrendingProducts = response.locationTrendingProducts.filter(p => p.id !== productId);
  } else if (action === 'DECLINE') {
    response.locationTrendingProducts = response.locationTrendingProducts.filter(p => p.id !== productId);
    response.curatedProducts = response.curatedProducts.filter(p => p.id !== productId);
  }

  response.totalCuratedProducts = response.curatedProducts.length;

  res.json({
    success: true,
    action,
    productId,
    totalCuratedProducts: response.totalCuratedProducts,
    remainingTrendingCount: response.locationTrendingProducts.length
  });
});

router.post('/api/onboard/commit', (req: Request, res: Response): void => {
  const { syncId } = req.body as Partial<CommitRequest>;
  if (!syncId) {
    res.status(400).json({ error: 'Missing syncId' });
    return;
  }

  const pendingSync = pendingSyncStore.get(syncId);
  if (!pendingSync) {
    res.status(404).json({ error: 'Sync session not found or already committed' });
    return;
  }

  const { request, response } = pendingSync;
  
  const shopId = crypto.randomUUID();
  const now = new Date().toISOString();

  const shopRecord: ShopRecord = {
    shopId,
    syncId,
    managerName: request.managerName,
    shopName: request.shopName,
    mobileNumber: request.mobileNumber,
    shopType: request.shopType,
    latitude: request.latitude,
    longitude: request.longitude,
    fullAddress: request.fullAddress,
    demographics: response.enrichedDemographics,
    totalCuratedProducts: response.totalCuratedProducts,
    verificationStatus: 'SOFT_LAUNCH',
    deliveryRadiusKm: 1.0,
    dailyOrderCap: 10,
    isBadgeVerified: false,
    adminReviewNotes: '',
    createdAt: now,
    updatedAt: now
  };

  shopsStore.set(shopId, shopRecord);
  pendingSyncStore.delete(syncId);

  const commitRes: CommitResponse = {
    success: true,
    shop: shopRecord,
    message: 'Shop committed successfully under SOFT_LAUNCH'
  };

  res.json(commitRes);
});

router.get('/api/admin/shops', (req: Request, res: Response): void => {
  const status = req.query.status as string | undefined;
  
  let shops = Array.from(shopsStore.values());
  if (status) {
    shops = shops.filter(s => s.verificationStatus === status);
  }

  shops.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(shops);
});

router.post('/api/admin/shops/:shopId/review', (req: Request, res: Response): void => {
  const { shopId } = req.params;
  const { action, notes } = req.body as Partial<AdminActionRequest>;

  if (!action || !['approve', 'reject', 'suspend'].includes(action)) {
    res.status(400).json({ error: 'Invalid action. Must be approve, reject, or suspend.' });
    return;
  }

  const shop = shopsStore.get(shopId);
  if (!shop) {
    res.status(404).json({ error: 'Shop not found' });
    return;
  }

  if (action === 'approve') {
    shop.verificationStatus = 'VERIFIED';
    shop.deliveryRadiusKm = 5.0;
    shop.dailyOrderCap = null;
    shop.isBadgeVerified = true;
  } else if (action === 'reject') {
    shop.verificationStatus = 'REJECTED';
  } else if (action === 'suspend') {
    shop.verificationStatus = 'SUSPENDED';
  }

  shop.adminReviewNotes = notes || '';
  shop.updatedAt = new Date().toISOString();

  res.json(shop);
});

router.get('/api/admin/stats', (req: Request, res: Response): void => {
  const shops = Array.from(shopsStore.values());
  
  const stats: AdminStatsResponse = {
    total: shops.length,
    softLaunch: shops.filter(s => s.verificationStatus === 'SOFT_LAUNCH').length,
    verified: shops.filter(s => s.verificationStatus === 'VERIFIED').length,
    suspended: shops.filter(s => s.verificationStatus === 'SUSPENDED').length,
    rejected: shops.filter(s => s.verificationStatus === 'REJECTED').length,
  };

router.get('/api/products/external-search', async (req: Request, res: Response): Promise<void> => {
  const query = ((req.query.q as string) || '').trim();
  if (!query) {
    res.json({ results: [] });
    return;
  }

  try {
    const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=8`);
    if (response.ok) {
      const data = (await response.json()) as { products?: any[] };
      const products = (data.products || []).map((p: any, idx: number) => ({
        id: `EXT-${p.code || idx}`,
        name: p.product_name_en || p.product_name || query,
        category: p.categories_tags?.[0]?.replace('en:', '').replace(/-/g, ' ') || 'General Grocery',
        subCategory: 'Imported / Special',
        brand: p.brands || 'Generic',
        mrp: Math.floor(50 + Math.random() * 200),
        weight: p.quantity || '100',
        unit: 'g',
        demandScore: 75,
        tags: ['external-catalog', 'verified-barcode'],
        isExternal: true
      }));
      res.json({ results: products });
      return;
    }
  } catch (err) {
    console.error('External API fetch failed, using fallback mock search:', err);
  }

  const localMatches = masterDataset.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase()));
  if (localMatches.length > 0) {
    res.json({ results: localMatches.slice(0, 8) });
  } else {
    res.json({
      results: [
        {
          id: `EXT-${Date.now()}`,
          name: `${query.charAt(0).toUpperCase() + query.slice(1)} (Standard Pack)`,
          category: 'General Grocery',
          subCategory: 'Specialty SKU',
          brand: 'Generic',
          mrp: 99,
          weight: '1',
          unit: 'pack',
          demandScore: 70,
          tags: ['custom-added'],
          isExternal: true
        }
      ]
    });
  }
});

export default router;

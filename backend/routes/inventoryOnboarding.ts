import { Router, Request, Response } from 'express';
import crypto from 'crypto';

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

const masterDataset: Product[] = [
  // 1. Dairy & Milk Products
  {
    id: 'DAI-001', name: 'Amul Toned Milk', category: 'Dairy & Milk Products', subCategory: 'Milk', brand: 'Amul', mrp: 30, weight: '500', unit: 'ml', demandScore: 95, tags: ['daily-essential', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'DAI-002', name: 'Mother Dairy Curd', category: 'Dairy & Milk Products', subCategory: 'Curd', brand: 'Mother Dairy', mrp: 40, weight: '400', unit: 'g', demandScore: 90, tags: ['daily-essential', 'ready-to-eat'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'DAI-003', name: 'Amul Butter', category: 'Dairy & Milk Products', subCategory: 'Butter', brand: 'Amul', mrp: 55, weight: '100', unit: 'g', demandScore: 88, tags: ['staple', 'breakfast'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'DAI-004', name: 'Britannia Cheese Slices', category: 'Dairy & Milk Products', subCategory: 'Cheese', brand: 'Britannia', mrp: 85, weight: '100', unit: 'g', demandScore: 75, tags: ['breakfast', 'quick-snack'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: true
  },
  {
    id: 'DAI-005', name: 'Amul Taaza Milk', category: 'Dairy & Milk Products', subCategory: 'Milk', brand: 'Amul', mrp: 60, weight: '1', unit: 'L', demandScore: 92, tags: ['daily-essential', 'affordable'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'DAI-006', name: 'Gowardhan Ghee', category: 'Dairy & Milk Products', subCategory: 'Ghee', brand: 'Gowardhan', mrp: 280, weight: '500', unit: 'ml', demandScore: 70, tags: ['staple', 'premium'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential'], studentPopular: false, premiumTier: true
  },
  {
    id: 'DAI-007', name: 'Epigamia Greek Yogurt', category: 'Dairy & Milk Products', subCategory: 'Yogurt', brand: 'Epigamia', mrp: 45, weight: '90', unit: 'g', demandScore: 65, tags: ['health', 'quick-snack'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['mixed', 'commercial'], studentPopular: false, premiumTier: true
  },
  {
    id: 'DAI-008', name: 'Amul Masti Buttermilk', category: 'Dairy & Milk Products', subCategory: 'Beverage', brand: 'Amul', mrp: 15, weight: '200', unit: 'ml', demandScore: 85, tags: ['beverage', 'affordable', 'quick-snack'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'DAI-009', name: 'Nestle Milkmaid', category: 'Dairy & Milk Products', subCategory: 'Condensed Milk', brand: 'Nestle', mrp: 140, weight: '400', unit: 'g', demandScore: 50, tags: ['baking', 'sweet'], targetShopSize: ['large'], suitableAreaTypes: ['residential'], studentPopular: false, premiumTier: true
  },
  {
    id: 'DAI-010', name: 'Mother Dairy Paneer', category: 'Dairy & Milk Products', subCategory: 'Paneer', brand: 'Mother Dairy', mrp: 85, weight: '200', unit: 'g', demandScore: 80, tags: ['daily-essential'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'DAI-011', name: 'Amul Kool Flavoured Milk', category: 'Dairy & Milk Products', subCategory: 'Beverage', brand: 'Amul', mrp: 25, weight: '200', unit: 'ml', demandScore: 82, tags: ['beverage', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'DAI-012', name: 'Amul Lassi', category: 'Dairy & Milk Products', subCategory: 'Beverage', brand: 'Amul', mrp: 20, weight: '200', unit: 'ml', demandScore: 78, tags: ['beverage', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },

  // 2. Snacks & Namkeen
  {
    id: 'SNA-001', name: 'Lay\'s Classic Salted', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Lay\'s', mrp: 20, weight: '52', unit: 'g', demandScore: 98, tags: ['quick-snack', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-002', name: 'Lay\'s Magic Masala', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Lay\'s', mrp: 20, weight: '52', unit: 'g', demandScore: 99, tags: ['quick-snack', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-003', name: 'Kurkure Masala Munch', category: 'Snacks & Namkeen', subCategory: 'Extruded Snacks', brand: 'Kurkure', mrp: 10, weight: '40', unit: 'g', demandScore: 95, tags: ['quick-snack', 'student-friendly', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-004', name: 'Haldiram\'s Aloo Bhujia', category: 'Snacks & Namkeen', subCategory: 'Namkeen', brand: 'Haldiram\'s', mrp: 55, weight: '200', unit: 'g', demandScore: 90, tags: ['snack', 'household'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'SNA-005', name: 'Bingo Mad Angles', category: 'Snacks & Namkeen', subCategory: 'Extruded Snacks', brand: 'Bingo', mrp: 10, weight: '40', unit: 'g', demandScore: 85, tags: ['quick-snack', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-006', name: 'Doritos Nacho Cheese', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Doritos', mrp: 50, weight: '60', unit: 'g', demandScore: 75, tags: ['premium-snack', 'student-friendly'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['mixed', 'commercial'], studentPopular: true, premiumTier: true
  },
  {
    id: 'SNA-007', name: 'Haldiram\'s Moong Dal', category: 'Snacks & Namkeen', subCategory: 'Namkeen', brand: 'Haldiram\'s', mrp: 55, weight: '200', unit: 'g', demandScore: 80, tags: ['snack', 'household'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'SNA-008', name: 'Pringles Original', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Pringles', mrp: 110, weight: '110', unit: 'g', demandScore: 60, tags: ['premium-snack'], targetShopSize: ['large'], suitableAreaTypes: ['mixed', 'commercial'], studentPopular: true, premiumTier: true
  },
  {
    id: 'SNA-009', name: 'Cheetos Cheese Puffs', category: 'Snacks & Namkeen', subCategory: 'Extruded Snacks', brand: 'Cheetos', mrp: 20, weight: '40', unit: 'g', demandScore: 70, tags: ['quick-snack', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-010', name: 'Balaji Wafers Cream & Onion', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Balaji', mrp: 10, weight: '35', unit: 'g', demandScore: 85, tags: ['quick-snack', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'SNA-011', name: 'Haldiram\'s Navrattan', category: 'Snacks & Namkeen', subCategory: 'Namkeen', brand: 'Haldiram\'s', mrp: 55, weight: '200', unit: 'g', demandScore: 75, tags: ['snack', 'household'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'SNA-012', name: 'Too Yumm! Multigrain Chips', category: 'Snacks & Namkeen', subCategory: 'Chips', brand: 'Too Yumm!', mrp: 20, weight: '45', unit: 'g', demandScore: 65, tags: ['health', 'premium-snack'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['commercial', 'mixed'], studentPopular: false, premiumTier: true
  },

  // 3. Beverages
  {
    id: 'BEV-001', name: 'Coca-Cola', category: 'Beverages', subCategory: 'Cold Drinks', brand: 'Coca-Cola', mrp: 40, weight: '750', unit: 'ml', demandScore: 98, tags: ['beverage', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-002', name: 'Pepsi', category: 'Beverages', subCategory: 'Cold Drinks', brand: 'Pepsi', mrp: 40, weight: '750', unit: 'ml', demandScore: 97, tags: ['beverage', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-003', name: 'Maaza Mango Drink', category: 'Beverages', subCategory: 'Juice', brand: 'Maaza', mrp: 35, weight: '600', unit: 'ml', demandScore: 92, tags: ['beverage', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-004', name: 'Real Mixed Fruit Juice', category: 'Beverages', subCategory: 'Juice', brand: 'Real', mrp: 110, weight: '1', unit: 'L', demandScore: 85, tags: ['beverage', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BEV-005', name: 'Bisleri Mineral Water', category: 'Beverages', subCategory: 'Water', brand: 'Bisleri', mrp: 20, weight: '1', unit: 'L', demandScore: 99, tags: ['beverage', 'essential', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-006', name: 'Red Bull Energy Drink', category: 'Beverages', subCategory: 'Energy Drink', brand: 'Red Bull', mrp: 115, weight: '250', unit: 'ml', demandScore: 70, tags: ['beverage', 'premium', 'student-friendly'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['commercial', 'mixed'], studentPopular: true, premiumTier: true
  },
  {
    id: 'BEV-007', name: 'Paper Boat Aamras', category: 'Beverages', subCategory: 'Juice', brand: 'Paper Boat', mrp: 30, weight: '200', unit: 'ml', demandScore: 65, tags: ['beverage', 'premium-snack'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: true
  },
  {
    id: 'BEV-008', name: 'Nescafe Classic Coffee', category: 'Beverages', subCategory: 'Coffee', brand: 'Nescafe', mrp: 160, weight: '50', unit: 'g', demandScore: 88, tags: ['beverage', 'coffee', 'staple'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-009', name: 'Brooke Bond Red Label Tea', category: 'Beverages', subCategory: 'Tea', brand: 'Brooke Bond', mrp: 120, weight: '250', unit: 'g', demandScore: 95, tags: ['beverage', 'staple'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BEV-010', name: 'Sprite', category: 'Beverages', subCategory: 'Cold Drinks', brand: 'Sprite', mrp: 40, weight: '750', unit: 'ml', demandScore: 94, tags: ['beverage', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BEV-011', name: 'Tropicana 100% Orange Juice', category: 'Beverages', subCategory: 'Juice', brand: 'Tropicana', mrp: 120, weight: '1', unit: 'L', demandScore: 80, tags: ['beverage', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BEV-012', name: 'Kinley Club Soda', category: 'Beverages', subCategory: 'Soda', brand: 'Kinley', mrp: 20, weight: '750', unit: 'ml', demandScore: 75, tags: ['beverage'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['commercial', 'mixed'], studentPopular: false, premiumTier: false
  },

  // 4. Staples & Grains
  {
    id: 'STA-001', name: 'Aashirvaad Whole Wheat Atta', category: 'Staples & Grains', subCategory: 'Flour', brand: 'Aashirvaad', mrp: 215, weight: '5', unit: 'kg', demandScore: 98, tags: ['staple', 'essential'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-002', name: 'Fortune Basmati Rice', category: 'Staples & Grains', subCategory: 'Rice', brand: 'Fortune', mrp: 450, weight: '5', unit: 'kg', demandScore: 90, tags: ['staple'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'STA-003', name: 'Tata Salt', category: 'Staples & Grains', subCategory: 'Salt', brand: 'Tata', mrp: 25, weight: '1', unit: 'kg', demandScore: 100, tags: ['staple', 'essential', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-004', name: 'MDH Chana Masala', category: 'Staples & Grains', subCategory: 'Spices', brand: 'MDH', mrp: 75, weight: '100', unit: 'g', demandScore: 85, tags: ['staple', 'spices'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-005', name: 'Everest Garam Masala', category: 'Staples & Grains', subCategory: 'Spices', brand: 'Everest', mrp: 80, weight: '100', unit: 'g', demandScore: 88, tags: ['staple', 'spices'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-006', name: 'India Gate Basmati Rice Mini', category: 'Staples & Grains', subCategory: 'Rice', brand: 'India Gate', mrp: 90, weight: '1', unit: 'kg', demandScore: 85, tags: ['staple'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-007', name: 'Tata Sampann Toor Dal', category: 'Staples & Grains', subCategory: 'Dal', brand: 'Tata Sampann', mrp: 160, weight: '1', unit: 'kg', demandScore: 92, tags: ['staple', 'essential'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-008', name: 'Madhur Pure & Hygienic Sugar', category: 'Staples & Grains', subCategory: 'Sugar', brand: 'Madhur', mrp: 55, weight: '1', unit: 'kg', demandScore: 96, tags: ['staple', 'essential'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-009', name: 'Rajdhani Besan', category: 'Staples & Grains', subCategory: 'Flour', brand: 'Rajdhani', mrp: 70, weight: '500', unit: 'g', demandScore: 80, tags: ['staple'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-010', name: 'Saffola Gold Cooking Oil', category: 'Staples & Grains', subCategory: 'Oil', brand: 'Saffola', mrp: 210, weight: '1', unit: 'L', demandScore: 90, tags: ['staple', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'STA-011', name: 'Fortune Sunlite Refined Sunflower Oil', category: 'Staples & Grains', subCategory: 'Oil', brand: 'Fortune', mrp: 150, weight: '1', unit: 'L', demandScore: 95, tags: ['staple', 'essential'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-012', name: 'Catch Coriander Powder', category: 'Staples & Grains', subCategory: 'Spices', brand: 'Catch', mrp: 65, weight: '200', unit: 'g', demandScore: 82, tags: ['staple', 'spices'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },

  // 5. Household & Cleaning
  {
    id: 'HOU-001', name: 'Surf Excel Easy Wash', category: 'Household & Cleaning', subCategory: 'Detergent', brand: 'Surf Excel', mrp: 110, weight: '1', unit: 'kg', demandScore: 95, tags: ['household', 'essential'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-002', name: 'Ariel Matic Front Load', category: 'Household & Cleaning', subCategory: 'Detergent', brand: 'Ariel', mrp: 250, weight: '1', unit: 'kg', demandScore: 85, tags: ['household', 'premium'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'HOU-003', name: 'Vim Dishwash Bar', category: 'Household & Cleaning', subCategory: 'Dishwash', brand: 'Vim', mrp: 25, weight: '200', unit: 'g', demandScore: 98, tags: ['household', 'essential', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-004', name: 'Vim Dishwash Liquid', category: 'Household & Cleaning', subCategory: 'Dishwash', brand: 'Vim', mrp: 115, weight: '500', unit: 'ml', demandScore: 90, tags: ['household'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-005', name: 'Harpic Toilet Cleaner', category: 'Household & Cleaning', subCategory: 'Cleaner', brand: 'Harpic', mrp: 95, weight: '500', unit: 'ml', demandScore: 92, tags: ['household', 'hygiene'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-006', name: 'Colin Glass Cleaner', category: 'Household & Cleaning', subCategory: 'Cleaner', brand: 'Colin', mrp: 95, weight: '500', unit: 'ml', demandScore: 85, tags: ['household'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-007', name: 'Lizol Floor Cleaner', category: 'Household & Cleaning', subCategory: 'Cleaner', brand: 'Lizol', mrp: 105, weight: '500', unit: 'ml', demandScore: 88, tags: ['household', 'hygiene'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-008', name: 'Odonil Room Freshener', category: 'Household & Cleaning', subCategory: 'Freshener', brand: 'Odonil', mrp: 50, weight: '50', unit: 'g', demandScore: 75, tags: ['household'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-009', name: 'Mortein Mosquito Repellent Refill', category: 'Household & Cleaning', subCategory: 'Repellent', brand: 'Mortein', mrp: 85, weight: '45', unit: 'ml', demandScore: 82, tags: ['household', 'health'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-010', name: 'All Out Ultra Refill', category: 'Household & Cleaning', subCategory: 'Repellent', brand: 'All Out', mrp: 85, weight: '45', unit: 'ml', demandScore: 80, tags: ['household', 'health'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'HOU-011', name: 'Comfort Fabric Conditioner', category: 'Household & Cleaning', subCategory: 'Fabric Care', brand: 'Comfort', mrp: 215, weight: '860', unit: 'ml', demandScore: 70, tags: ['household', 'premium'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'HOU-012', name: 'Scotch-Brite Scrub Pad', category: 'Household & Cleaning', subCategory: 'Cleaning Tool', brand: 'Scotch-Brite', mrp: 15, weight: '1', unit: 'pc', demandScore: 85, tags: ['household', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },

  // 6. Personal Care
  {
    id: 'PER-001', name: 'Dove Cream Beauty Bathing Bar', category: 'Personal Care', subCategory: 'Soap', brand: 'Dove', mrp: 60, weight: '100', unit: 'g', demandScore: 92, tags: ['hygiene', 'personal-care'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: true
  },
  {
    id: 'PER-002', name: 'Lifebuoy Total 10 Soap', category: 'Personal Care', subCategory: 'Soap', brand: 'Lifebuoy', mrp: 35, weight: '100', unit: 'g', demandScore: 95, tags: ['hygiene', 'health', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'PER-003', name: 'Pears Pure & Gentle Soap', category: 'Personal Care', subCategory: 'Soap', brand: 'Pears', mrp: 55, weight: '125', unit: 'g', demandScore: 85, tags: ['hygiene', 'personal-care'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'PER-004', name: 'Head & Shoulders Anti Dandruff Shampoo', category: 'Personal Care', subCategory: 'Shampoo', brand: 'Head & Shoulders', mrp: 165, weight: '180', unit: 'ml', demandScore: 90, tags: ['hygiene', 'personal-care'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'PER-005', name: 'Sunsilk Stunning Black Shine Shampoo', category: 'Personal Care', subCategory: 'Shampoo', brand: 'Sunsilk', mrp: 145, weight: '180', unit: 'ml', demandScore: 88, tags: ['hygiene', 'personal-care'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'PER-006', name: 'Colgate MaxFresh Red Gel Paste', category: 'Personal Care', subCategory: 'Toothpaste', brand: 'Colgate', mrp: 105, weight: '150', unit: 'g', demandScore: 94, tags: ['hygiene', 'personal-care'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'PER-007', name: 'Pepsodent Germi Check Toothpaste', category: 'Personal Care', subCategory: 'Toothpaste', brand: 'Pepsodent', mrp: 95, weight: '150', unit: 'g', demandScore: 85, tags: ['hygiene', 'personal-care'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'PER-008', name: 'Dettol Original Liquid Handwash', category: 'Personal Care', subCategory: 'Handwash', brand: 'Dettol', mrp: 110, weight: '200', unit: 'ml', demandScore: 96, tags: ['hygiene', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'PER-009', name: 'Parachute 100% Pure Coconut Oil', category: 'Personal Care', subCategory: 'Hair Oil', brand: 'Parachute', mrp: 100, weight: '250', unit: 'ml', demandScore: 92, tags: ['personal-care', 'staple'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'PER-010', name: 'Vaseline Intensive Care Body Lotion', category: 'Personal Care', subCategory: 'Lotion', brand: 'Vaseline', mrp: 299, weight: '400', unit: 'ml', demandScore: 75, tags: ['personal-care', 'winter'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'PER-011', name: 'Fair & Lovely Advanced Multi Vitamin', category: 'Personal Care', subCategory: 'Cream', brand: 'Glow & Lovely', mrp: 115, weight: '50', unit: 'g', demandScore: 80, tags: ['personal-care'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'PER-012', name: 'Gillette Mach3 Razor', category: 'Personal Care', subCategory: 'Shaving', brand: 'Gillette', mrp: 299, weight: '1', unit: 'pc', demandScore: 65, tags: ['personal-care', 'mens'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: false, premiumTier: true
  },

  // 7. Bakery & Bread
  {
    id: 'BAK-001', name: 'Britannia Daily Fresh White Bread', category: 'Bakery & Bread', subCategory: 'Bread', brand: 'Britannia', mrp: 40, weight: '400', unit: 'g', demandScore: 95, tags: ['breakfast', 'staple', 'quick-snack'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-002', name: 'Britannia 100% Whole Wheat Bread', category: 'Bakery & Bread', subCategory: 'Bread', brand: 'Britannia', mrp: 50, weight: '400', unit: 'g', demandScore: 85, tags: ['breakfast', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAK-003', name: 'Parle-G Original Gluco Biscuits', category: 'Bakery & Bread', subCategory: 'Biscuits', brand: 'Parle', mrp: 10, weight: '130', unit: 'g', demandScore: 100, tags: ['snack', 'affordable', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-004', name: 'Britannia Good Day Cashew Cookies', category: 'Bakery & Bread', subCategory: 'Cookies', brand: 'Britannia', mrp: 20, weight: '75', unit: 'g', demandScore: 92, tags: ['snack', 'tea-time'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-005', name: 'Parle Hide & Seek Choco Chip', category: 'Bakery & Bread', subCategory: 'Cookies', brand: 'Parle', mrp: 30, weight: '82', unit: 'g', demandScore: 88, tags: ['snack', 'kids', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-006', name: 'Britannia Marie Gold', category: 'Bakery & Bread', subCategory: 'Biscuits', brand: 'Britannia', mrp: 15, weight: '120', unit: 'g', demandScore: 94, tags: ['snack', 'tea-time', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BAK-007', name: 'Cadbury Oreo Vanilla Creme', category: 'Bakery & Bread', subCategory: 'Biscuits', brand: 'Cadbury', mrp: 30, weight: '120', unit: 'g', demandScore: 85, tags: ['snack', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-008', name: 'Sunfeast Dark Fantasy Choco Fills', category: 'Bakery & Bread', subCategory: 'Cookies', brand: 'Sunfeast', mrp: 40, weight: '75', unit: 'g', demandScore: 80, tags: ['snack', 'premium-snack'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: true
  },
  {
    id: 'BAK-009', name: 'Britannia Bourbon', category: 'Bakery & Bread', subCategory: 'Biscuits', brand: 'Britannia', mrp: 30, weight: '150', unit: 'g', demandScore: 82, tags: ['snack', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-010', name: 'Britannia Milk Bikis', category: 'Bakery & Bread', subCategory: 'Biscuits', brand: 'Britannia', mrp: 20, weight: '100', unit: 'g', demandScore: 78, tags: ['snack', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-011', name: 'Britannia Fruity Fun Cake', category: 'Bakery & Bread', subCategory: 'Cake', brand: 'Britannia', mrp: 15, weight: '50', unit: 'g', demandScore: 75, tags: ['snack', 'quick-snack'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'BAK-012', name: 'Britannia Toastea Premium Rusk', category: 'Bakery & Bread', subCategory: 'Rusk', brand: 'Britannia', mrp: 45, weight: '273', unit: 'g', demandScore: 88, tags: ['snack', 'tea-time'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },

  // 8. Frozen & Ready-to-Eat
  {
    id: 'FRO-001', name: 'McCain French Fries', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Snacks', brand: 'McCain', mrp: 150, weight: '420', unit: 'g', demandScore: 85, tags: ['frozen', 'quick-snack'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: true
  },
  {
    id: 'FRO-002', name: 'McCain Smiles', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Snacks', brand: 'McCain', mrp: 130, weight: '415', unit: 'g', demandScore: 75, tags: ['frozen', 'kids'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'FRO-003', name: 'ITC Aashirvaad Malabar Paratha', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Bread', brand: 'Aashirvaad', mrp: 110, weight: '400', unit: 'g', demandScore: 78, tags: ['frozen', 'ready-to-eat'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'FRO-004', name: 'MTR Ready To Eat Poha', category: 'Frozen & Ready-to-Eat', subCategory: 'Ready Meals', brand: 'MTR', mrp: 50, weight: '60', unit: 'g', demandScore: 82, tags: ['ready-to-eat', 'instant-food', 'breakfast'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'FRO-005', name: 'MTR Minute Fresh Upma', category: 'Frozen & Ready-to-Eat', subCategory: 'Ready Meals', brand: 'MTR', mrp: 45, weight: '60', unit: 'g', demandScore: 80, tags: ['ready-to-eat', 'instant-food', 'breakfast'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'FRO-006', name: 'Safal Frozen Green Peas', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Veg', brand: 'Safal', mrp: 140, weight: '1', unit: 'kg', demandScore: 88, tags: ['frozen', 'staple'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'FRO-007', name: 'Venky\'s Chicken Nuggets', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Meat', brand: 'Venky\'s', mrp: 210, weight: '500', unit: 'g', demandScore: 72, tags: ['frozen', 'premium-snack'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: true
  },
  {
    id: 'FRO-008', name: 'Haldiram\'s Frozen Samosa', category: 'Frozen & Ready-to-Eat', subCategory: 'Frozen Snacks', brand: 'Haldiram\'s', mrp: 180, weight: '600', unit: 'g', demandScore: 70, tags: ['frozen', 'snack'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'FRO-009', name: 'iD Idli & Dosa Batter', category: 'Frozen & Ready-to-Eat', subCategory: 'Batter', brand: 'iD Fresh Food', mrp: 95, weight: '1', unit: 'kg', demandScore: 90, tags: ['fresh', 'breakfast', 'ready-to-eat'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'FRO-010', name: 'Maggi 2-Minute Noodles', category: 'Frozen & Ready-to-Eat', subCategory: 'Instant Noodles', brand: 'Maggi', mrp: 14, weight: '70', unit: 'g', demandScore: 99, tags: ['instant-food', 'student-friendly', 'affordable', 'quick-snack'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'FRO-011', name: 'Sunfeast Yippee Magic Masala', category: 'Frozen & Ready-to-Eat', subCategory: 'Instant Noodles', brand: 'Sunfeast', mrp: 14, weight: '60', unit: 'g', demandScore: 92, tags: ['instant-food', 'student-friendly', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'commercial', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'FRO-012', name: 'Ching\'s Secret Hakka Noodles', category: 'Frozen & Ready-to-Eat', subCategory: 'Instant Noodles', brand: 'Ching\'s', mrp: 20, weight: '150', unit: 'g', demandScore: 85, tags: ['instant-food', 'student-friendly'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },

  // 9. Baby & Kids
  {
    id: 'BAB-001', name: 'Nestle Cerelac Wheat Apple', category: 'Baby & Kids', subCategory: 'Baby Food', brand: 'Nestle', mrp: 280, weight: '300', unit: 'g', demandScore: 85, tags: ['baby-care', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-002', name: 'Nestle Lactogen 1', category: 'Baby & Kids', subCategory: 'Infant Formula', brand: 'Nestle', mrp: 390, weight: '400', unit: 'g', demandScore: 82, tags: ['baby-care', 'essential'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-003', name: 'Dexolac Stage 1', category: 'Baby & Kids', subCategory: 'Infant Formula', brand: 'Dexolac', mrp: 350, weight: '400', unit: 'g', demandScore: 70, tags: ['baby-care'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-004', name: 'Johnson\'s Baby Powder', category: 'Baby & Kids', subCategory: 'Baby Skincare', brand: 'Johnson\'s', mrp: 165, weight: '200', unit: 'g', demandScore: 90, tags: ['baby-care', 'hygiene'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BAB-005', name: 'Johnson\'s Baby Soap', category: 'Baby & Kids', subCategory: 'Baby Bath', brand: 'Johnson\'s', mrp: 65, weight: '100', unit: 'g', demandScore: 88, tags: ['baby-care', 'hygiene'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BAB-006', name: 'Himalaya Baby Cream', category: 'Baby & Kids', subCategory: 'Baby Skincare', brand: 'Himalaya', mrp: 145, weight: '100', unit: 'ml', demandScore: 80, tags: ['baby-care', 'health'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BAB-007', name: 'Huggies Wonder Pants Medium', category: 'Baby & Kids', subCategory: 'Diapers', brand: 'Huggies', mrp: 450, weight: '40', unit: 'pc', demandScore: 95, tags: ['baby-care', 'essential', 'hygiene'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-008', name: 'Pampers Active Baby Large', category: 'Baby & Kids', subCategory: 'Diapers', brand: 'Pampers', mrp: 699, weight: '44', unit: 'pc', demandScore: 92, tags: ['baby-care', 'hygiene', 'premium'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-009', name: 'MamyPoko Pants Standard Small', category: 'Baby & Kids', subCategory: 'Diapers', brand: 'MamyPoko', mrp: 199, weight: '20', unit: 'pc', demandScore: 88, tags: ['baby-care', 'hygiene', 'affordable'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'BAB-010', name: 'Sebamed Baby Wash Extra Soft', category: 'Baby & Kids', subCategory: 'Baby Bath', brand: 'Sebamed', mrp: 475, weight: '200', unit: 'ml', demandScore: 60, tags: ['baby-care', 'premium', 'health'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-011', name: 'Mamaearth Nourishing Baby Hair Oil', category: 'Baby & Kids', subCategory: 'Baby Haircare', brand: 'Mamaearth', mrp: 299, weight: '100', unit: 'ml', demandScore: 65, tags: ['baby-care', 'premium'], targetShopSize: ['large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: true
  },
  {
    id: 'BAB-012', name: 'LuvLap Baby Wipes', category: 'Baby & Kids', subCategory: 'Baby Wipes', brand: 'LuvLap', mrp: 99, weight: '72', unit: 'pc', demandScore: 85, tags: ['baby-care', 'hygiene'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: false, premiumTier: false
  },

  // 10. Stationery & Essentials
  {
    id: 'STA-101', name: 'Classmate Single Line Notebook', category: 'Stationery & Essentials', subCategory: 'Notebooks', brand: 'Classmate', mrp: 50, weight: '1', unit: 'pc', demandScore: 92, tags: ['stationery', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-102', name: 'Classmate Long Book', category: 'Stationery & Essentials', subCategory: 'Notebooks', brand: 'Classmate', mrp: 75, weight: '1', unit: 'pc', demandScore: 88, tags: ['stationery', 'student-friendly'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-103', name: 'Cello Gripper Ball Pen Blue', category: 'Stationery & Essentials', subCategory: 'Pens', brand: 'Cello', mrp: 10, weight: '1', unit: 'pc', demandScore: 95, tags: ['stationery', 'student-friendly', 'affordable'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial', 'industrial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-104', name: 'Reynolds Trimax Roller Pen Blue', category: 'Stationery & Essentials', subCategory: 'Pens', brand: 'Reynolds', mrp: 50, weight: '1', unit: 'pc', demandScore: 80, tags: ['stationery', 'student-friendly', 'premium'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['mixed', 'commercial'], studentPopular: true, premiumTier: true
  },
  {
    id: 'STA-105', name: 'Apsara Platinum Pencils Pack', category: 'Stationery & Essentials', subCategory: 'Pencils', brand: 'Apsara', mrp: 50, weight: '10', unit: 'pc', demandScore: 85, tags: ['stationery', 'student-friendly', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-106', name: 'Nataraj Plasto Eraser Pack', category: 'Stationery & Essentials', subCategory: 'Erasers', brand: 'Nataraj', mrp: 20, weight: '5', unit: 'pc', demandScore: 82, tags: ['stationery', 'student-friendly', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-107', name: 'Scotch Clear Tape', category: 'Stationery & Essentials', subCategory: 'Adhesive', brand: 'Scotch', mrp: 25, weight: '1', unit: 'pc', demandScore: 75, tags: ['stationery', 'household'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial', 'industrial'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-108', name: 'Fevicol MR Squeeze Bottle', category: 'Stationery & Essentials', subCategory: 'Adhesive', brand: 'Fevicol', mrp: 30, weight: '50', unit: 'g', demandScore: 80, tags: ['stationery', 'student-friendly', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-109', name: 'Fevistik Glue Stick', category: 'Stationery & Essentials', subCategory: 'Adhesive', brand: 'Fevicol', mrp: 15, weight: '8', unit: 'g', demandScore: 85, tags: ['stationery', 'student-friendly'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed', 'commercial'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-110', name: 'Camlin Wax Crayons 12 Shades', category: 'Stationery & Essentials', subCategory: 'Art Supplies', brand: 'Camlin', mrp: 25, weight: '1', unit: 'pack', demandScore: 78, tags: ['stationery', 'kids'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: false, premiumTier: false
  },
  {
    id: 'STA-111', name: 'White Chart Paper', category: 'Stationery & Essentials', subCategory: 'Paper', brand: 'Generic', mrp: 5, weight: '1', unit: 'pc', demandScore: 60, tags: ['stationery', 'student-friendly', 'kids'], targetShopSize: ['small', 'medium', 'large'], suitableAreaTypes: ['residential', 'mixed'], studentPopular: true, premiumTier: false
  },
  {
    id: 'STA-112', name: 'Kangaroo Mini Stapler', category: 'Stationery & Essentials', subCategory: 'Office Supplies', brand: 'Kangaroo', mrp: 65, weight: '1', unit: 'pc', demandScore: 65, tags: ['stationery', 'commercial'], targetShopSize: ['medium', 'large'], suitableAreaTypes: ['commercial', 'mixed'], studentPopular: false, premiumTier: true
  }
];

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

export function detectCityFromAddressOrCoordinates(address: string, lat: number, lng: number): string {
  const addr = (address || '').toLowerCase();
  if (addr.includes('delhi') || (lat >= 28.4 && lat <= 28.9 && lng >= 76.9 && lng <= 77.4)) return 'Delhi';
  if (addr.includes('mumbai') || (lat >= 18.9 && lat <= 19.3 && lng >= 72.7 && lng <= 73.1)) return 'Mumbai';
  if (addr.includes('bangalore') || addr.includes('bengaluru') || (lat >= 12.8 && lat <= 13.2)) return 'Bangalore';
  if (addr.includes('gurgaon') || addr.includes('gurugram')) return 'Gurgaon';
  if (addr.includes('noida')) return 'Noida';
  if (addr.includes('hyderabad')) return 'Hyderabad';
  if (addr.includes('kolkata')) return 'Kolkata';
  if (addr.includes('chennai')) return 'Chennai';
  if (addr.includes('pune')) return 'Pune';
  
  // Extract city name from address if formatted as "City, State"
  const parts = address.split(',');
  if (parts.length >= 2) {
    const candidate = parts[parts.length - 2].trim();
    if (candidate.length > 2 && !/\d/.test(candidate)) {
      return candidate.charAt(0).toUpperCase() + candidate.slice(1);
    }
  }
  return 'Delhi';
}

export function getWeatherContextForCity(city: string): string {
  const c = city.toLowerCase();
  if (c.includes('delhi') || c.includes('noida') || c.includes('gurgaon')) {
    return '☀️ Peak Summer (38°C) — High Demand for Hydration & Quick Snacks in Delhi NCR';
  }
  if (c.includes('mumbai') || c.includes('chennai')) {
    return '🌧️ Humid Coastal Climate — High Demand for Tea, Coffee & Packaged Goods';
  }
  return '☀️ Warm Season — High Velocity FMCG Essentials';
}

export function generateLocationTrendingProducts(city: string, demographics: GeoDemographics, masterDataset: Product[]): Product[] {
  const sampleBadges = [
    `🔥 Stocked by 94% Kirana shops in ${city}`,
    `⚡ #1 Fast-Moving SKU in ${city} NCR`,
    `⭐ 88% shops in ${city} reorder weekly`,
    `🚀 +35% Week-over-Week Demand Spike in ${city}`,
    `🏆 Top Consumer Choice in ${city}`,
    `🔥 High Footfall Favorite in ${city}`
  ];

  const weatherNotes = [
    `☀️ Peak Summer Essential in ${city}`,
    `⚡ Instant Daily Velocity`,
    `🍵 Daily Staple in ${city}`,
    `🔥 Fast Selling SKU`
  ];

  // Pick top high demand items suitable for this city/demographics
  const candidates = [...masterDataset]
    .filter(p => p.demandScore >= 85)
    .sort((a, b) => b.demandScore - a.demandScore)
    .slice(0, 10);

  return candidates.map((prod, idx) => {
    return {
      ...prod,
      isLocationTrending: true,
      cityPopularity: sampleBadges[idx % sampleBadges.length],
      weatherBoostNote: weatherNotes[idx % weatherNotes.length]
    };
  });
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

  res.json(stats);
});

export default router;

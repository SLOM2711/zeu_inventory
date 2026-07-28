import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  TextInput,
  Platform,
  StatusBar
} from 'react-native';
import {
  ArrowLeft,
  CheckCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Package,
  Coffee,
  RefreshCw,
  MapPin,
  AlertCircle,
  Check,
  TrendingUp,
  Sparkles,
  Milk,
  Apple,
  Plus,
  X,
  Flame,
  Sun,
  ThumbsUp
} from 'lucide-react-native';

const LOADING_MESSAGES = [
  "🔍 Analyzing neighborhood demand patterns...",
  "📊 Scanning 40,000+ products in master database...",
  "🏪 Matching products to your shop profile...",
  "🧠 AI filtering based on local demographics...",
  "📍 Factoring in nearby schools & offices...",
  "✨ Building your custom smart shelf...",
  "🚀 Almost there! Finalizing your inventory..."
];

const getCategoryIcon = (category, size, color) => {
  const cat = (category || '').toLowerCase();
  if (cat.includes('beverage') || cat.includes('drink')) return <Coffee size={size} color={color} />;
  if (cat.includes('dairy') || cat.includes('milk')) return <Milk size={size} color={color} />;
  if (cat.includes('fruit') || cat.includes('veg')) return <Apple size={size} color={color} />;
  return <Package size={size} color={color} />;
};

export default function InventoryPreview({ shopData, onConfirm, onBack }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [respondingProductId, setRespondingProductId] = useState(null);
  const [actionSuccessMessage, setActionSuccessMessage] = useState(null);

  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState(new Set());
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    let messageInterval;
    if (loading) {
      messageInterval = setInterval(() => {
        setLoadingMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 2000);
    }
    return () => clearInterval(messageInterval);
  }, [loading]);

  const fetchInventory = async () => {
    setLoading(true);
    setError(null);
    setLoadingMessageIndex(0);
    
    try {
      const startTime = Date.now();
      
      const apiUrl = Platform.OS === 'android' 
        ? 'http://10.0.2.2:3000/api/onboard/smart-sync'
        : 'http://localhost:3000/api/onboard/smart-sync';
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(shopData),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch inventory: ${response.status}`);
      }
      
      const result = await response.json();
      
      const elapsedTime = Date.now() - startTime;
      if (elapsedTime < 3000) {
        await new Promise(resolve => setTimeout(resolve, 3000 - elapsedTime));
      }
      
      setData(result);
      setTrendingProducts(result.locationTrendingProducts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while connecting to the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleRecommendationAction = async (product, action) => {
    if (!data) return;
    setRespondingProductId(product.id);

    // Optimistic UI update
    setTrendingProducts(prev => prev.filter(p => p.id !== product.id));

    if (action === 'ACCEPT') {
      setData(prev => {
        if (!prev) return prev;
        const exists = prev.curatedProducts.some(p => p.id === product.id);
        const newCurated = exists ? prev.curatedProducts : [product, ...prev.curatedProducts];
        return {
          ...prev,
          curatedProducts: newCurated,
          totalCuratedProducts: newCurated.length
        };
      });
      setActionSuccessMessage(`Added "${product.name}" to inventory!`);
    } else {
      setActionSuccessMessage(`Skipped "${product.name}".`);
    }

    setTimeout(() => setActionSuccessMessage(null), 2500);

    try {
      const apiUrl = Platform.OS === 'android'
        ? 'http://10.0.2.2:3000/api/inventory/recommendations/respond'
        : 'http://localhost:3000/api/inventory/recommendations/respond';

      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syncId: data.syncId, productId: product.id, action })
      });
    } catch (err) {
      console.error('Failed to record recommendation response:', err);
    } finally {
      setRespondingProductId(null);
    }
  };

  const handleAcceptAllRecommendations = async () => {
    if (!data || trendingProducts.length === 0) return;
    const currentTrending = [...trendingProducts];
    setTrendingProducts([]);

    setData(prev => {
      if (!prev) return prev;
      const existingIds = new Set(prev.curatedProducts.map(p => p.id));
      const toAdd = currentTrending.filter(p => !existingIds.has(p.id));
      const newCurated = [...toAdd, ...prev.curatedProducts];
      return {
        ...prev,
        curatedProducts: newCurated,
        totalCuratedProducts: newCurated.length
      };
    });

    setActionSuccessMessage(`Accepted all ${currentTrending.length} trending items!`);
    setTimeout(() => setActionSuccessMessage(null), 3000);

    try {
      const apiUrl = Platform.OS === 'android'
        ? 'http://10.0.2.2:3000/api/inventory/recommendations/respond'
        : 'http://localhost:3000/api/inventory/recommendations/respond';

      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syncId: data.syncId, action: 'ACCEPT_ALL' })
      });
    } catch (err) {
      console.error('Failed to sync accept all:', err);
    }
  };

  const toggleCategory = (category) => {
    const nextSet = new Set(expandedCategories);
    if (nextSet.has(category)) {
      nextSet.delete(category);
    } else {
      nextSet.add(category);
    }
    setExpandedCategories(nextSet);
  };

  const handleConfirm = async () => {
    if (!data) return;
    setConfirming(true);
    try {
      const apiUrl = Platform.OS === 'android'
        ? 'http://10.0.2.2:3000/api/onboard/commit'
        : 'http://localhost:3000/api/onboard/commit';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syncId: data.syncId }),
      });

      if (!response.ok) {
        throw new Error(`Commit failed: ${response.status}`);
      }

      const result = await response.json();
      onConfirm(result.shop);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to commit inventory. Please try again.');
      setConfirming(false);
    }
  };

  const groupedProducts = useMemo(() => {
    if (!data) return {};
    
    const filtered = data.curatedProducts.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    }, {});
  }, [data, searchQuery]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.zeuBrand}>Zeu</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00D2FF" style={styles.spinner} />
          <Text style={styles.loadingMessage}>{LOADING_MESSAGES[loadingMessageIndex]}</Text>
          <View style={styles.progressAnimation}>
            <View style={[styles.progressDot, { opacity: loadingMessageIndex % 3 === 0 ? 1 : 0.3 }]} />
            <View style={[styles.progressDot, { opacity: loadingMessageIndex % 3 === 1 ? 1 : 0.3 }]} />
            <View style={[styles.progressDot, { opacity: loadingMessageIndex % 3 === 2 ? 1 : 0.3 }]} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topNav}>
          <TouchableOpacity onPress={onBack} style={styles.iconButton}>
            <ArrowLeft color="#FFFFFF" size={24} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Setup Failed</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.errorContainer}>
          <AlertCircle color="#FF5252" size={64} style={{ marginBottom: 16 }} />
          <Text style={styles.errorTitle}>Connection Error</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchInventory}>
            <RefreshCw color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
            <Text style={styles.retryButtonText}>Retry Sync</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!data) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topNav}>
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <ArrowLeft color="#FFFFFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Inventory Preview</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Success Header */}
        <View style={styles.successHeader}>
          <CheckCircle color="#00E676" size={48} />
          <Text style={styles.successTitle}>Your Smart Inventory is Ready!</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>Sync ID: {data.syncId}</Text>
            <Text style={styles.metaText}>•</Text>
            <Text style={styles.metaText}>{new Date(data.generatedAt).toLocaleDateString()}</Text>
          </View>
        </View>

        {/* Demographics Pills */}
        <View style={styles.pillsContainer}>
          <View style={styles.pill}>
            <MapPin color="#00D2FF" size={12} style={{ marginRight: 4 }} />
            <Text style={styles.pillText}>{data.enrichedDemographics.areaType.toUpperCase()}</Text>
          </View>
          <View style={styles.pill}>
            <TrendingUp color="#FFD700" size={12} style={{ marginRight: 4 }} />
            <Text style={styles.pillText}>{data.enrichedDemographics.populationDensity.toUpperCase()} DENSITY</Text>
          </View>
          {(data.enrichedDemographics.nearbySchools || data.enrichedDemographics.nearbyColleges) && (
            <View style={styles.pill}>
              <Text style={styles.pillText}>NEAR SCHOOLS/COLLEGES</Text>
            </View>
          )}
        </View>

        {/* Stats Bar */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{data.totalMasterProducts.toLocaleString()}+</Text>
            <Text style={styles.statLabel}>Master Products</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#00D2FF' }]}>{data.totalCuratedProducts.toLocaleString()}</Text>
            <Text style={styles.statLabel}>AI Selected</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#00E676' }]}>
              {Math.round((data.totalCuratedProducts / data.totalMasterProducts) * 10000) / 100}%
            </Text>
            <Text style={styles.statLabel}>Match Rate</Text>
          </View>
        </View>

        {/* Location Trending Products Section */}
        {trendingProducts.length > 0 && (
          <View style={styles.trendingSection}>
            <View style={styles.trendingHeader}>
              <View style={styles.trendingTitleRow}>
                <Flame color="#FF5252" size={20} style={{ marginRight: 8 }} />
                <Text style={styles.trendingSectionTitle}>
                  Trending in {data.detectedCity || 'Delhi'}
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.acceptAllBtn} 
                onPress={handleAcceptAllRecommendations}
                activeOpacity={0.7}
              >
                <Sparkles color="#FFD700" size={13} style={{ marginRight: 4 }} />
                <Text style={styles.acceptAllBtnText}>Accept All ({trendingProducts.length})</Text>
              </TouchableOpacity>
            </View>

            {data.weatherContext ? (
              <View style={styles.weatherBanner}>
                <Sun color="#FFD700" size={13} style={{ marginRight: 6 }} />
                <Text style={styles.weatherBannerText}>{data.weatherContext}</Text>
              </View>
            ) : null}

            {actionSuccessMessage ? (
              <View style={styles.toastBanner}>
                <CheckCircle color="#00E676" size={14} style={{ marginRight: 6 }} />
                <Text style={styles.toastText}>{actionSuccessMessage}</Text>
              </View>
            ) : null}

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.trendingScrollContainer}>
              {trendingProducts.map((prod) => (
                <View key={prod.id} style={styles.trendingCard}>
                  <View style={styles.trendingCardHeader}>
                    <Text style={styles.trendingCategoryPill}>{prod.category.split('&')[0].trim()}</Text>
                    <Text style={styles.trendingMrp}>₹{prod.mrp}</Text>
                  </View>
                  
                  <Text style={styles.trendingProdName} numberOfLines={2}>{prod.name}</Text>
                  <Text style={styles.trendingProdBrand}>{prod.brand} • {prod.weight} {prod.unit}</Text>

                  {prod.cityPopularity ? (
                    <View style={styles.cityBadgePill}>
                      <ThumbsUp color="#00D2FF" size={10} style={{ marginRight: 4 }} />
                      <Text style={styles.cityBadgeText} numberOfLines={1}>{prod.cityPopularity}</Text>
                    </View>
                  ) : null}

                  <View style={styles.trendingCardActions}>
                    <TouchableOpacity 
                      style={styles.declineBtn} 
                      onPress={() => handleRecommendationAction(prod, 'DECLINE')}
                      disabled={respondingProductId === prod.id}
                      activeOpacity={0.7}
                    >
                      <X color="#FF5252" size={14} style={{ marginRight: 3 }} />
                      <Text style={styles.declineBtnText}>Skip</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                      style={styles.acceptBtn} 
                      onPress={() => handleRecommendationAction(prod, 'ACCEPT')}
                      disabled={respondingProductId === prod.id}
                      activeOpacity={0.7}
                    >
                      <Plus color="#0A0A0F" size={14} style={{ marginRight: 3 }} />
                      <Text style={styles.acceptBtnText}>Accept</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.divider} />

        {/* Search */}
        <View style={styles.searchContainer}>
          <Search color="#8B8BA3" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products, brands, or categories..."
            placeholderTextColor="#8B8BA3"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category List */}
        <View style={styles.listContainer}>
          {Object.keys(groupedProducts).length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No local products found for "{searchQuery}"</Text>
              <TouchableOpacity
                style={styles.externalSearchBtn}
                onPress={async () => {
                  if (!searchQuery.trim()) return;
                  try {
                    const apiUrl = Platform.OS === 'android'
                      ? `http://10.0.2.2:3000/api/products/external-search?q=${encodeURIComponent(searchQuery)}`
                      : `http://localhost:3000/api/products/external-search?q=${encodeURIComponent(searchQuery)}`;
                    const res = await fetch(apiUrl);
                    if (res.ok) {
                      const extData = await res.json();
                      if (extData.results && extData.results.length > 0) {
                        const newExtProducts = extData.results;
                        setData(prev => {
                          if (!prev) return prev;
                          const existingIds = new Set(prev.curatedProducts.map(p => p.id));
                          const toAdd = newExtProducts.filter(p => !existingIds.has(p.id));
                          return {
                            ...prev,
                            curatedProducts: [...toAdd, ...prev.curatedProducts],
                            totalCuratedProducts: prev.curatedProducts.length + toAdd.length
                          };
                        });
                        setActionSuccessMessage(`Added ${newExtProducts.length} items from global search!`);
                        setTimeout(() => setActionSuccessMessage(null), 3000);
                      }
                    }
                  } catch (e) {
                    console.error(e);
                  }
                }}
                activeOpacity={0.8}
              >
                <Sparkles color="#00D2FF" size={16} style={{ marginRight: 6 }} />
                <Text style={styles.externalSearchBtnText}>Search Global Catalog for "{searchQuery}"</Text>
              </TouchableOpacity>
            </View>
          ) : (
            Object.entries(groupedProducts).map(([category, products]) => {
              const isExpanded = expandedCategories.has(category);
              return (
                <View key={category} style={styles.categoryCard}>
                  <TouchableOpacity
                    style={styles.categoryHeader}
                    onPress={() => toggleCategory(category)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.categoryHeaderLeft}>
                      {getCategoryIcon(category, 20, '#6C5CE7')}
                      <Text style={styles.categoryTitle}>{category}</Text>
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{products.length}</Text>
                      </View>
                    </View>
                    {isExpanded ? (
                      <ChevronUp color="#8B8BA3" size={20} />
                    ) : (
                      <ChevronDown color="#8B8BA3" size={20} />
                    )}
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.productList}>
                      {products.map((product) => (
                        <View key={product.id} style={styles.productRow}>
                          <View style={styles.productInfo}>
                            <Text style={styles.productName}>{product.name}</Text>
                            <Text style={styles.productBrand}>{product.brand} • {product.weight} {product.unit}</Text>
                          </View>
                          <View style={styles.productRight}>
                            <Text style={styles.productPrice}>₹{product.mrp}</Text>
                            <View style={styles.demandContainer}>
                              <Text style={styles.demandLabel}>Demand</Text>
                              <View style={styles.demandBarBg}>
                                <View 
                                  style={[
                                    styles.demandBarFill, 
                                    { 
                                      width: `${Math.min(product.demandScore, 100)}%`,
                                      backgroundColor: product.demandScore > 80 ? '#00E676' : 
                                                      product.demandScore > 50 ? '#FFD700' : '#FF5252' 
                                    }
                                  ]} 
                                />
                              </View>
                            </View>
                          </View>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })
          )}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Sticky Confirm Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={[styles.confirmButton, confirming && styles.confirmingButton]} 
          onPress={handleConfirm}
          disabled={confirming}
        >
          {confirming ? (
            <ActivityIndicator color="#0A0A0F" size="small" />
          ) : (
            <>
              <Check color="#0A0A0F" size={24} style={{ marginRight: 8 }} />
              <Text style={styles.confirmButtonText}>Verify & Go Live on Zeu Customer App</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  zeuBrand: {
    color: '#6C5CE7',
    fontSize: 32,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  spinner: {
    marginBottom: 24,
  },
  loadingMessage: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
  },
  progressAnimation: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00D2FF',
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E2E',
  },
  iconButton: {
    padding: 8,
  },
  navTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    color: '#8B8BA3',
    fontSize: 12,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  errorText: {
    color: '#8B8BA3',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C5CE7',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#14141F',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E1E2E',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#1E1E2E',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#8B8BA3',
    fontSize: 11,
    fontWeight: '500',
  },
  trendingSection: {
    marginBottom: 24,
    backgroundColor: '#12121D',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2A1F3D',
  },
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  trendingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendingSectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  acceptAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#261F42',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4A3B78',
  },
  acceptAllBtnText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
  },
  weatherBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1B10',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3D3512',
    marginBottom: 12,
  },
  weatherBannerText: {
    color: '#FFD700',
    fontSize: 11,
    fontWeight: '500',
  },
  toastBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A291C',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#135438',
    marginBottom: 12,
  },
  toastText: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: '500',
  },
  trendingScrollContainer: {
    gap: 12,
    paddingRight: 16,
  },
  trendingCard: {
    width: 200,
    backgroundColor: '#1A1A28',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2A2A3E',
    justifyContent: 'space-between',
  },
  trendingCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trendingCategoryPill: {
    color: '#8B8BA3',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  trendingMrp: {
    color: '#00E676',
    fontSize: 14,
    fontWeight: 'bold',
  },
  trendingProdName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    height: 34,
  },
  trendingProdBrand: {
    color: '#8B8BA3',
    fontSize: 11,
    marginBottom: 8,
  },
  cityBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F2634',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#184763',
  },
  cityBadgeText: {
    color: '#00D2FF',
    fontSize: 10,
    fontWeight: '500',
    flex: 1,
  },
  trendingCardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  declineBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#26141D',
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4D1D2C',
  },
  declineBtnText: {
    color: '#FF5252',
    fontSize: 12,
    fontWeight: '600',
  },
  acceptBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00E676',
    paddingVertical: 8,
    borderRadius: 8,
  },
  acceptBtnText: {
    color: '#0A0A0F',
    fontSize: 12,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#1E1E2E',
    marginBottom: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#1E1E2E',
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 14,
  },
  listContainer: {
    gap: 12,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    color: '#8B8BA3',
    fontSize: 15,
    marginBottom: 16,
  },
  externalSearchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F2634',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00D2FF',
  },
  externalSearchBtnText: {
    color: '#00D2FF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  categoryCard: {
    backgroundColor: '#14141F',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E1E2E',
    overflow: 'hidden',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  categoryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoryTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#1E1E2E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#00D2FF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productList: {
    borderTopWidth: 1,
    borderTopColor: '#1E1E2E',
    backgroundColor: '#0A0A0F',
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E2E',
  },
  productInfo: {
    flex: 1,
    paddingRight: 16,
  },
  productName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  productBrand: {
    color: '#8B8BA3',
    fontSize: 12,
  },
  productRight: {
    alignItems: 'flex-end',
  },
  productPrice: {
    color: '#00E676',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  demandContainer: {
    alignItems: 'flex-end',
  },
  demandLabel: {
    color: '#8B8BA3',
    fontSize: 10,
    marginBottom: 2,
  },
  demandBarBg: {
    width: 48,
    height: 4,
    backgroundColor: '#1E1E2E',
    borderRadius: 2,
    overflow: 'hidden',
  },
  demandBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(10, 10, 15, 0.95)',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
    borderTopWidth: 1,
    borderTopColor: '#1E1E2E',
  },
  confirmButton: {
    backgroundColor: '#00E676',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
  },
  confirmingButton: {
    backgroundColor: '#00B259',
  },
  confirmButtonText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

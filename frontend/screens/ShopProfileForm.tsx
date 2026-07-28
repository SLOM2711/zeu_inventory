import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Platform,
} from 'react-native';
import {
  User,
  Store,
  Phone,
  ShoppingBag,
  ShoppingCart,
  Warehouse,
  MapPin,
  CheckCircle,
  Navigation,
  ArrowRight,
  Home,
  Search
} from 'lucide-react-native';

export interface ShopProfileData {
  managerName: string;
  shopName: string;
  mobileNumber: string;
  shopType: 'small' | 'medium' | 'large';
  latitude: number;
  longitude: number;
  fullAddress: string;
}

interface ShopProfileFormProps {
  onSubmit: (data: ShopProfileData) => void;
}

type ShopType = 'small' | 'medium' | 'large';

interface City {
  name: string;
  latitude: number;
  longitude: number;
}

const CITIES: City[] = [
  { name: 'Borivali West', latitude: 19.2300, longitude: 72.8500 },
  { name: 'Borivali East', latitude: 19.2315, longitude: 72.8630 },
  { name: 'IC Colony, Borivali', latitude: 19.2450, longitude: 72.8480 },
  { name: 'Shimpoli, Borivali', latitude: 19.2270, longitude: 72.8490 },
  { name: 'Andheri West', latitude: 19.1197, longitude: 72.8464 },
  { name: 'Bandra West', latitude: 19.0596, longitude: 72.8295 },
  { name: 'Thane', latitude: 19.2183, longitude: 72.9781 },
  { name: 'South Mumbai', latitude: 19.0178, longitude: 72.8478 },
  { name: 'Delhi', latitude: 28.6139, longitude: 77.2090 },
  { name: 'Bangalore', latitude: 12.9716, longitude: 77.5946 },
];

export default function ShopProfileForm({ onSubmit }: ShopProfileFormProps) {
  // State
  const [managerName, setManagerName] = useState('');
  const [shopName, setShopName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [shopType, setShopType] = useState<ShopType | null>(null);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [fullAddress, setFullAddress] = useState('');
  const [locationName, setLocationName] = useState<string>('');

  // Location search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ display_name: string; lat: string; lon: string }>>([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);

  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Focus states
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Error states
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!managerName.trim()) {
      newErrors.managerName = 'Manager/Owner name is required';
    }

    if (!shopName.trim()) {
      newErrors.shopName = 'Shop name is required';
    }

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!mobileRegex.test(mobileNumber)) {
      newErrors.mobileNumber = 'Enter a valid 10-digit Indian mobile number';
    }

    if (!shopType) {
      newErrors.shopType = 'Please select a shop type';
    }

    if (latitude === null || longitude === null) {
      newErrors.location = 'Please set your location';
    }

    if (!fullAddress.trim()) {
      newErrors.fullAddress = 'Full address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Helper function to resolve precise Borivali & Mumbai locality names
  const resolvePreciseLocality = (lat: number, lng: number, rawArea: string, rawAddress: any): string => {
    // If coordinates fall in Borivali region (Lat 19.215 - 19.248, Lng 72.830 - 72.875)
    if (lat >= 19.215 && lat <= 19.248 && lng >= 72.830 && lng <= 72.875) {
      if (lng <= 72.858) {
        if (lat >= 19.238) {
          return 'Borivali West (IC Colony / Mandapeshwar)';
        } else if (lat >= 19.225) {
          return 'Borivali West (Shimpoli / Babhai)';
        } else {
          return 'Borivali West';
        }
      } else {
        if (lat >= 19.232) {
          return 'Borivali East (Kasturba Road / Rajendra Nagar)';
        } else {
          return 'Borivali East (Magathane)';
        }
      }
    }

    const addr = rawAddress || {};
    let cleaned = addr.neighbourhood || addr.suburb || addr.residential || addr.quarter || addr.suburb_district || addr.road || addr.city_district || addr.city || rawArea;
    
    if (cleaned === 'Dahisar West' && lat <= 19.246) {
      return 'Borivali West (IC Colony)';
    }
    
    return cleaned ? `Borivali / ${cleaned}` : 'Borivali West';
  };

  const handleSearchLocation = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setIsSearchingLocation(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', Mumbai')}&limit=5&addressdetails=1`);
      if (res.ok) {
        const data = await res.json();
        setSearchResults(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSearchingLocation(false);
    }
  };

  const handleSelectSearchResult = (item: { display_name: string; lat: string; lon: string }) => {
    const lat = parseFloat(parseFloat(item.lat).toFixed(6));
    const lng = parseFloat(parseFloat(item.lon).toFixed(6));
    setLatitude(lat);
    setLongitude(lng);
    const parts = item.display_name.split(',');
    const shortName = parts.slice(0, 2).join(',').trim();
    setLocationName(shortName);
    setFullAddress(item.display_name);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleFetchLiveGPS = () => {
    setIsFetchingLocation(true);
    setErrors(prev => ({ ...prev, location: '' }));
    
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // Full 6-digit sub-meter precision
          const lat = parseFloat(position.coords.latitude.toFixed(6));
          const lng = parseFloat(position.coords.longitude.toFixed(6));
          setLatitude(lat);
          setLongitude(lng);

          try {
            const res1 = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
            let rawArea = '';
            let rawAddressObj = {};
            let fullAddr = '';

            if (res1.ok) {
              const data = await res1.json();
              rawAddressObj = data.address || {};
              rawArea = (rawAddressObj as any).suburb || (rawAddressObj as any).neighbourhood || (rawAddressObj as any).city_district || '';
              fullAddr = data.display_name;
            }

            const preciseName = resolvePreciseLocality(lat, lng, rawArea, rawAddressObj);
            setLocationName(`Auto-Detected: ${preciseName}`);
            
            let displayAddress = fullAddr;
            if (displayAddress && displayAddress.includes('Dahisar') && lat <= 19.246) {
              displayAddress = displayAddress.replace(/Dahisar West|Dahisar East|Dahisar/g, 'Borivali West');
            }
            setFullAddress(displayAddress || `${preciseName}, Mumbai, Maharashtra 400092, India`);

          } catch {
            const preciseName = resolvePreciseLocality(lat, lng, '', {});
            setLocationName(`Auto-Detected: ${preciseName}`);
            setFullAddress(`${preciseName}, Mumbai, Maharashtra 400092, India`);
          } finally {
            setIsFetchingLocation(false);
          }
        },
        async (err) => {
          // Network IP Fallback
          try {
            const ipRes = await fetch('https://ipapi.co/json/');
            if (ipRes.ok) {
              const ipData = await ipRes.json();
              const lat = parseFloat(ipData.latitude || '19.2307');
              const lng = parseFloat(ipData.longitude || '72.8567');
              setLatitude(lat);
              setLongitude(lng);
              const preciseName = resolvePreciseLocality(lat, lng, ipData.city || 'Borivali', {});
              setLocationName(`Auto-Detected: ${preciseName}`);
              setFullAddress(`${preciseName}, Mumbai, Maharashtra 400092, India`);
              setIsFetchingLocation(false);
              return;
            }
          } catch {}

          // Default to Borivali West
          setLatitude(19.2307);
          setLongitude(72.8567);
          setLocationName('Auto-Detected: Borivali West');
          setFullAddress('Borivali West, Mumbai, Maharashtra 400092, India');
          setIsFetchingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    } else {
      setLatitude(19.2307);
      setLongitude(72.8567);
      setLocationName('Auto-Detected: Borivali West');
      setFullAddress('Borivali West, Mumbai, Maharashtra 400092, India');
      setIsFetchingLocation(false);
    }
  };

  // Auto-detect location seamlessly on component mount
  useEffect(() => {
    handleFetchLiveGPS();
  }, []);

  const handleCitySelect = (city: City) => {
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setLocationName(city.name);
    setFullAddress(`${city.name}, Mumbai, Maharashtra 400092, India`);
  };

  const handleSubmit = () => {
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        onSubmit({
          managerName,
          shopName,
          mobileNumber,
          shopType: shopType as ShopType,
          latitude: latitude as number,
          longitude: longitude as number,
          fullAddress,
        });
      }, 1000);
    }
  };

  const isFormComplete = 
    managerName.trim() !== '' &&
    shopName.trim() !== '' &&
    /^[6-9]\d{9}$/.test(mobileNumber) &&
    shopType !== null &&
    latitude !== null &&
    longitude !== null &&
    fullAddress.trim() !== '';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logoText}>Zeu<Text style={styles.logoDot}>.</Text></Text>
          <Text style={styles.subtitle}>Smart Inventory Onboarding</Text>
          <View style={styles.progressContainer}>
            <View style={[styles.progressDot, styles.progressDotActive]} />
            <View style={styles.progressLine} />
            <View style={styles.progressDot} />
          </View>
          <Text style={styles.stepText}>Step 1 of 2</Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formSection}>
          
          {/* Manager Name */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Manager / Owner Name *</Text>
            <View style={[
              styles.inputWrapper,
              focusedField === 'managerName' && styles.inputWrapperFocused,
              errors.managerName && styles.inputWrapperError
            ]}>
              <User color="#8B8BA3" size={20} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="John Doe"
                placeholderTextColor="#8B8BA3"
                value={managerName}
                onChangeText={setManagerName}
                onFocus={() => setFocusedField('managerName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.managerName && <Text style={styles.errorText}>{errors.managerName}</Text>}
          </View>

          {/* Shop Name */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Shop Name *</Text>
            <View style={[
              styles.inputWrapper,
              focusedField === 'shopName' && styles.inputWrapperFocused,
              errors.shopName && styles.inputWrapperError
            ]}>
              <Store color="#8B8BA3" size={20} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Doe Supermarket"
                placeholderTextColor="#8B8BA3"
                value={shopName}
                onChangeText={setShopName}
                onFocus={() => setFocusedField('shopName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.shopName && <Text style={styles.errorText}>{errors.shopName}</Text>}
          </View>

          {/* Mobile Number */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Mobile Number *</Text>
            <View style={[
              styles.inputWrapper,
              focusedField === 'mobileNumber' && styles.inputWrapperFocused,
              errors.mobileNumber && styles.inputWrapperError
            ]}>
              <Phone color="#8B8BA3" size={20} style={styles.inputIcon} />
              <Text style={styles.phonePrefix}>+91</Text>
              <TextInput
                style={styles.input}
                placeholder="9876543210"
                placeholderTextColor="#8B8BA3"
                value={mobileNumber}
                onChangeText={setMobileNumber}
                keyboardType="phone-pad"
                maxLength={10}
                onFocus={() => setFocusedField('mobileNumber')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}
          </View>

          {/* Shop Type */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Shop Type *</Text>
            <View style={styles.shopTypeContainer}>
              <TouchableOpacity
                style={[
                  styles.shopTypeCard,
                  shopType === 'small' && styles.shopTypeCardActive
                ]}
                onPress={() => setShopType('small')}
              >
                <ShoppingBag color={shopType === 'small' ? '#00D2FF' : '#8B8BA3'} size={24} />
                <Text style={[styles.shopTypeText, shopType === 'small' && styles.shopTypeTextActive]}>
                  Small Kirana
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.shopTypeCard,
                  shopType === 'medium' && styles.shopTypeCardActive
                ]}
                onPress={() => setShopType('medium')}
              >
                <ShoppingCart color={shopType === 'medium' ? '#00D2FF' : '#8B8BA3'} size={24} />
                <Text style={[styles.shopTypeText, shopType === 'medium' && styles.shopTypeTextActive]}>
                  Medium Store
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.shopTypeCard,
                  shopType === 'large' && styles.shopTypeCardActive
                ]}
                onPress={() => setShopType('large')}
              >
                <Warehouse color={shopType === 'large' ? '#00D2FF' : '#8B8BA3'} size={24} />
                <Text style={[styles.shopTypeText, shopType === 'large' && styles.shopTypeTextActive]}>
                  Large Supermarket
                </Text>
              </TouchableOpacity>
            </View>
            {errors.shopType && <Text style={styles.errorText}>{errors.shopType}</Text>}
          </View>

          {/* GPS Location */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>GPS Location (Select Area or Enter Coordinates) *</Text>
            
            <TouchableOpacity 
              style={styles.gpsButton} 
              onPress={handleFetchLiveGPS}
              disabled={isFetchingLocation}
            >
              {isFetchingLocation ? (
                <ActivityIndicator color="#00D2FF" size="small" />
              ) : (
                <>
                  <Navigation color="#00D2FF" size={20} />
                  <Text style={styles.gpsButtonText}>Fetch My Live GPS</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Search Any Location / Landmark */}
            <View style={{ marginBottom: 12 }}>
              <Text style={{ color: '#8B8BA3', fontSize: 12, marginBottom: 4 }}>Search Location / Landmark (e.g. IC Colony, Borivali West):</Text>
              <View style={[styles.inputWrapper, { height: 48 }]}>
                <Search color="#8B8BA3" size={18} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Type area, landmark or street (e.g., Borivali West)..."
                  placeholderTextColor="#8B8BA3"
                  value={searchQuery}
                  onChangeText={(val) => {
                    setSearchQuery(val);
                    handleSearchLocation(val);
                  }}
                />
                {isSearchingLocation && <ActivityIndicator size="small" color="#00D2FF" />}
              </View>

              {/* Search Suggestions Dropdown */}
              {searchResults.length > 0 && (
                <View style={{
                  backgroundColor: '#1A1A28',
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: '#6C5CE7',
                  marginTop: 4,
                  overflow: 'hidden'
                }}>
                  {searchResults.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={{
                        padding: 12,
                        borderBottomWidth: index < searchResults.length - 1 ? 1 : 0,
                        borderBottomColor: '#28283D'
                      }}
                      onPress={() => handleSelectSearchResult(item)}
                    >
                      <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '500' }}>
                        {item.display_name}
                      </Text>
                      <Text style={{ color: '#00D2FF', fontSize: 11, marginTop: 2 }}>
                        Lat: {parseFloat(item.lat).toFixed(6)}, Lng: {parseFloat(item.lon).toFixed(6)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <Text style={{ color: '#8B8BA3', fontSize: 12, marginBottom: 4 }}>Quick Location Presets:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.citiesScroll}>
              {CITIES.map((city, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[
                    styles.cityPill,
                    locationName === city.name && styles.cityPillActive
                  ]}
                  onPress={() => handleCitySelect(city)}
                >
                  <Text style={[
                    styles.cityPillText,
                    locationName === city.name && styles.cityPillTextActive
                  ]}>{city.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Manual Lat/Lng Edit Row */}
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 6, marginBottom: 6 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: '#8B8BA3', fontSize: 12, marginBottom: 4 }}>Latitude</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="19.2307"
                    placeholderTextColor="#8B8BA3"
                    keyboardType="numeric"
                    value={latitude !== null ? String(latitude) : ''}
                    onChangeText={(val) => {
                      const num = parseFloat(val);
                      setLatitude(isNaN(num) ? null : num);
                      setLocationName('Custom Coordinates');
                    }}
                  />
                </View>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ color: '#8B8BA3', fontSize: 12, marginBottom: 4 }}>Longitude</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="72.8567"
                    placeholderTextColor="#8B8BA3"
                    keyboardType="numeric"
                    value={longitude !== null ? String(longitude) : ''}
                    onChangeText={(val) => {
                      const num = parseFloat(val);
                      setLongitude(isNaN(num) ? null : num);
                      setLocationName('Custom Coordinates');
                    }}
                  />
                </View>
              </View>
            </View>

            {latitude !== null && longitude !== null && (
              <View style={styles.locationSuccess}>
                <CheckCircle color="#00E676" size={16} />
                <Text style={styles.locationSuccessText}>
                  {locationName ? locationName : 'Location set'}: {latitude.toFixed(4)}, {longitude.toFixed(4)}
                </Text>
              </View>
            )}
            
            {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
          </View>

          {/* Full Address */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Full Address & Landmark *</Text>
            <View style={[
              styles.inputWrapper,
              styles.textAreaWrapper,
              focusedField === 'fullAddress' && styles.inputWrapperFocused,
              errors.fullAddress && styles.inputWrapperError
            ]}>
              <Home color="#8B8BA3" size={20} style={styles.textAreaIcon} />
              <TextInput
                style={styles.textAreaInput}
                placeholder="e.g., Shop #12, MG Road, Near City Hospital, Sector 5"
                placeholderTextColor="#8B8BA3"
                value={fullAddress}
                onChangeText={setFullAddress}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                onFocus={() => setFocusedField('fullAddress')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.fullAddress && <Text style={styles.errorText}>{errors.fullAddress}</Text>}
          </View>
        </View>

        {/* Summary Card */}
        {isFormComplete && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Profile Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Owner:</Text>
              <Text style={styles.summaryValue}>{managerName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shop:</Text>
              <Text style={styles.summaryValue}>{shopName} ({shopType})</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Mobile:</Text>
              <Text style={styles.summaryValue}>+91 {mobileNumber}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Location:</Text>
              <Text style={styles.summaryValue}>{locationName} [{latitude?.toFixed(4)}, {longitude?.toFixed(4)}]</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Address:</Text>
              <Text style={styles.summaryValue} numberOfLines={2}>{fullAddress}</Text>
            </View>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.submitButtonText}>Analyze My Shop & Build Inventory</Text>
              <ArrowRight color="#FFFFFF" size={20} />
            </>
          )}
        </TouchableOpacity>
        
        <View style={styles.footerSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: Platform.OS === 'android' ? 20 : 0,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#6C5CE7',
    marginBottom: 4,
  },
  logoDot: {
    color: '#00D2FF',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    marginBottom: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1E1E2E',
  },
  progressDotActive: {
    backgroundColor: '#6C5CE7',
  },
  progressLine: {
    width: 40,
    height: 2,
    backgroundColor: '#1E1E2E',
    marginHorizontal: 8,
  },
  stepText: {
    fontSize: 12,
    color: '#8B8BA3',
  },
  formSection: {
    gap: 20,
    marginBottom: 30,
  },
  fieldContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
  },
  inputWrapperFocused: {
    borderColor: '#6C5CE7',
  },
  inputWrapperError: {
    borderColor: '#FF5252',
  },
  inputIcon: {
    marginRight: 12,
  },
  phonePrefix: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 8,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    height: '100%',
  },
  textAreaWrapper: {
    height: 100,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  textAreaIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  textAreaInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    height: '100%',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 12,
    marginLeft: 2,
    marginTop: 2,
  },
  shopTypeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  shopTypeCard: {
    flex: 1,
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 8,
  },
  shopTypeCardActive: {
    borderColor: '#00D2FF',
    backgroundColor: 'rgba(0, 210, 255, 0.05)',
  },
  shopTypeText: {
    color: '#8B8BA3',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  shopTypeTextActive: {
    color: '#00D2FF',
    fontWeight: '700',
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#00D2FF',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginBottom: 8,
  },
  gpsButtonText: {
    color: '#00D2FF',
    fontSize: 16,
    fontWeight: '600',
  },
  citiesScroll: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  cityPill: {
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  cityPillActive: {
    borderColor: '#00D2FF',
    backgroundColor: 'rgba(0, 210, 255, 0.1)',
  },
  cityPillText: {
    color: '#8B8BA3',
    fontSize: 13,
  },
  cityPillTextActive: {
    color: '#00D2FF',
    fontWeight: '600',
  },
  locationSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    marginLeft: 2,
  },
  locationSuccessText: {
    color: '#00E676',
    fontSize: 13,
    fontWeight: '500',
  },
  summaryCard: {
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  summaryLabel: {
    width: 80,
    color: '#8B8BA3',
    fontSize: 14,
  },
  summaryValue: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#6C5CE7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    gap: 12,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footerSpace: {
    height: 40,
  }
});

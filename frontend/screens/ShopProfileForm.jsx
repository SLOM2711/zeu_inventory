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

const CITIES = [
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

export default function ShopProfileForm({ onSubmit }) {
  // State
  const [managerName, setManagerName] = useState('');
  const [shopName, setShopName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [shopType, setShopType] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [fullAddress, setFullAddress] = useState('');
  const [locationName, setLocationName] = useState('');

  // Location search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);

  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Focus states
  const [focusedField, setFocusedField] = useState(null);

  // Error states
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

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

  const resolvePreciseLocality = (lat, lng, rawArea, rawAddress) => {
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

  const handleSearchLocation = async (query) => {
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

  const handleSelectSearchResult = (item) => {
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
              rawArea = rawAddressObj.suburb || rawAddressObj.neighbourhood || rawAddressObj.city_district || '';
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
        async () => {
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

  useEffect(() => {
    handleFetchLiveGPS();
  }, []);

  const handleCitySelect = (city) => {
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setLocationName(city.name);
    setFullAddress(`${city.name}, Mumbai, Maharashtra 400092, India`);
  };

  const handleSubmit = () => {
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        onSubmit({
          managerName,
          shopName,
          mobileNumber,
          shopType,
          latitude,
          longitude,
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

        <View style={styles.formSection}>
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
                  <Text style={styles.gpsButtonText}>Auto-Detect Live GPS Location</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.searchLocationContainer}>
              <View style={styles.searchLocationInputWrapper}>
                <Search color="#8B8BA3" size={18} style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.searchLocationInput}
                  placeholder="Search specific locality or area..."
                  placeholderTextColor="#8B8BA3"
                  value={searchQuery}
                  onChangeText={(q) => {
                    setSearchQuery(q);
                    handleSearchLocation(q);
                  }}
                />
              </View>

              {isSearchingLocation && (
                <ActivityIndicator size="small" color="#00D2FF" style={{ marginVertical: 8 }} />
              )}

              {searchResults.length > 0 && (
                <View style={styles.searchResultsDropdown}>
                  {searchResults.map((item, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={styles.searchResultItem}
                      onPress={() => handleSelectSearchResult(item)}
                    >
                      <MapPin color="#00D2FF" size={16} style={{ marginRight: 8 }} />
                      <Text style={styles.searchResultText} numberOfLines={2}>{item.display_name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <Text style={styles.citySelectorTitle}>Quick Select Popular Area:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cityChipsContainer}>
              {CITIES.map((c) => (
                <TouchableOpacity
                  key={c.name}
                  style={[
                    styles.cityChip,
                    locationName === c.name && styles.cityChipActive
                  ]}
                  onPress={() => handleCitySelect(c)}
                >
                  <MapPin color={locationName === c.name ? '#00D2FF' : '#8B8BA3'} size={14} style={{ marginRight: 4 }} />
                  <Text style={[styles.cityChipText, locationName === c.name && styles.cityChipTextActive]}>
                    {c.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.coordInputsRow}>
              <View style={[styles.coordInputWrapper, { marginRight: 8 }]}>
                <Text style={styles.coordLabel}>Lat</Text>
                <TextInput
                  style={styles.coordInput}
                  placeholder="19.230700"
                  placeholderTextColor="#8B8BA3"
                  keyboardType="numeric"
                  value={latitude !== null ? latitude.toString() : ''}
                  onChangeText={(val) => setLatitude(val ? parseFloat(val) : null)}
                />
              </View>
              <View style={styles.coordInputWrapper}>
                <Text style={styles.coordLabel}>Lng</Text>
                <TextInput
                  style={styles.coordInput}
                  placeholder="72.856700"
                  placeholderTextColor="#8B8BA3"
                  keyboardType="numeric"
                  value={longitude !== null ? longitude.toString() : ''}
                  onChangeText={(val) => setLongitude(val ? parseFloat(val) : null)}
                />
              </View>
            </View>

            {locationName ? (
              <View style={styles.detectedBadge}>
                <CheckCircle color="#00E676" size={16} style={{ marginRight: 6 }} />
                <Text style={styles.detectedBadgeText}>{locationName}</Text>
              </View>
            ) : null}

            {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Full Address *</Text>
            <View style={[
              styles.inputWrapper,
              styles.textAreaWrapper,
              focusedField === 'fullAddress' && styles.inputWrapperFocused,
              errors.fullAddress && styles.inputWrapperError
            ]}>
              <Home color="#8B8BA3" size={20} style={[styles.inputIcon, { marginTop: 12 }]} />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Shop No, Building Name, Street, Landmark, City, Pincode"
                placeholderTextColor="#8B8BA3"
                value={fullAddress}
                onChangeText={setFullAddress}
                multiline
                numberOfLines={3}
                onFocus={() => setFocusedField('fullAddress')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.fullAddress && <Text style={styles.errorText}>{errors.fullAddress}</Text>}
          </View>

          <TouchableOpacity
            style={[
              styles.submitButton,
              (!isFormComplete || isSubmitting) && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={!isFormComplete || isSubmitting}
            activeOpacity={0.8}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#0A0A0F" size="small" />
            ) : (
              <>
                <Text style={styles.submitButtonText}>Generate Smart Inventory</Text>
                <ArrowRight color="#0A0A0F" size={20} style={{ marginLeft: 8 }} />
              </>
            )}
          </TouchableOpacity>
        </View>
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
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  logoDot: {
    color: '#00D2FF',
  },
  subtitle: {
    fontSize: 16,
    color: '#8B8BA3',
    marginTop: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1E1E2E',
  },
  progressDotActive: {
    backgroundColor: '#6C5CE7',
    width: 12,
    height: 12,
    borderRadius: 6,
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
    marginTop: 8,
  },
  formSection: {
    gap: 20,
  },
  fieldContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E2EC',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 12,
    paddingHorizontal: 16,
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
    fontWeight: '600',
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 14,
  },
  textAreaWrapper: {
    alignItems: 'flex-start',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 12,
    marginTop: 4,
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
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  shopTypeCardActive: {
    borderColor: '#00D2FF',
    backgroundColor: '#0F2634',
  },
  shopTypeText: {
    color: '#8B8BA3',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  shopTypeTextActive: {
    color: '#FFFFFF',
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F2634',
    borderWidth: 1,
    borderColor: '#00D2FF',
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 8,
  },
  gpsButtonText: {
    color: '#00D2FF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  searchLocationContainer: {
    marginBottom: 12,
  },
  searchLocationInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchLocationInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 10,
  },
  searchResultsDropdown: {
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 10,
    marginTop: 4,
    maxHeight: 180,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E2E',
  },
  searchResultText: {
    color: '#FFFFFF',
    fontSize: 12,
    flex: 1,
  },
  citySelectorTitle: {
    color: '#8B8BA3',
    fontSize: 12,
    marginBottom: 6,
  },
  cityChipsContainer: {
    marginBottom: 12,
  },
  cityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  cityChipActive: {
    borderColor: '#00D2FF',
    backgroundColor: '#0F2634',
  },
  cityChipText: {
    color: '#8B8BA3',
    fontSize: 12,
  },
  cityChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  coordInputsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  coordInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  coordLabel: {
    color: '#8B8BA3',
    fontSize: 12,
    marginRight: 6,
    fontWeight: 'bold',
  },
  coordInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
    paddingVertical: 8,
  },
  detectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F3824',
    borderWidth: 1,
    borderColor: '#00E676',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  detectedBadgeText: {
    color: '#00E676',
    fontSize: 12,
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#00E676',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 12,
  },
  submitButtonDisabled: {
    backgroundColor: '#1E1E2E',
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

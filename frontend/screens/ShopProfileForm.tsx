import React, { useState } from 'react';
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
  Home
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
  { name: 'Mumbai', latitude: 19.0760, longitude: 72.8777 },
  { name: 'Delhi', latitude: 28.6139, longitude: 77.2090 },
  { name: 'Bangalore', latitude: 12.9716, longitude: 77.5946 },
  { name: 'Hyderabad', latitude: 17.3850, longitude: 78.4867 },
  { name: 'Chennai', latitude: 13.0827, longitude: 80.2707 },
  { name: 'Kolkata', latitude: 22.5726, longitude: 88.3639 },
  { name: 'Pune', latitude: 18.5204, longitude: 73.8567 },
  { name: 'Ahmedabad', latitude: 23.0225, longitude: 72.5714 },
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

  const handleFetchLiveGPS = () => {
    setIsFetchingLocation(true);
    setErrors(prev => ({ ...prev, location: '' }));
    
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = parseFloat(position.coords.latitude.toFixed(4));
          const lng = parseFloat(position.coords.longitude.toFixed(4));
          setLatitude(lat);
          setLongitude(lng);

          try {
            // Reverse geocode to get human-readable location name
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            if (res.ok) {
              const geoData = await res.json();
              const area = geoData.address.suburb || geoData.address.neighbourhood || geoData.address.city_district || geoData.address.city || geoData.address.town || geoData.address.state;
              setLocationName(area ? `Live GPS: ${area}` : `Live GPS (${lat}, ${lng})`);
              if (geoData.display_name && !fullAddress) {
                setFullAddress(geoData.display_name);
              }
            } else {
              setLocationName(`Live GPS (${lat}, ${lng})`);
            }
          } catch {
            setLocationName(`Live GPS (${lat}, ${lng})`);
          } finally {
            setIsFetchingLocation(false);
          }
        },
        (err) => {
          setIsFetchingLocation(false);
          setErrors(prev => ({
            ...prev,
            location: 'Location access denied or unavailable. Please enable browser location permission.'
          }));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      setIsFetchingLocation(false);
      setErrors(prev => ({
        ...prev,
        location: 'Geolocation is not supported by your browser/device.'
      }));
    }
  };

  const handleCitySelect = (city: City) => {
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setLocationName(city.name);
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
            <Text style={styles.label}>GPS Location *</Text>
            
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
                  <Text style={styles.gpsButtonText}>Fetch My Location</Text>
                </>
              )}
            </TouchableOpacity>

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

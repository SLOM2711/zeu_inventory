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
  StatusBar,
} from 'react-native';
import {
  User,
  Store,
  ShoppingBag,
  ShoppingCart,
  Warehouse,
  MapPin,
  CheckCircle,
  ArrowRight,
} from 'lucide-react-native';

export type ShopType = 'small' | 'medium' | 'large';

export interface ShopProfileData {
  managerName: string;
  shopName: string;
  shopType: ShopType;
  latitude: number;
  longitude: number;
}

interface ShopProfileFormProps {
  onSubmit: (data: ShopProfileData) => void;
}

export default function ShopProfileForm({ onSubmit }: ShopProfileFormProps) {
  const [managerName, setManagerName] = useState('');
  const [shopName, setShopName] = useState('');
  const [shopType, setShopType] = useState<ShopType | null>(null);
  
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [focusedField, setFocusedField] = useState<'manager' | 'shop' | null>(null);
  
  const [errors, setErrors] = useState<{
    managerName?: string;
    shopName?: string;
    shopType?: string;
    location?: string;
  }>({});

  const handleFetchLocation = () => {
    setIsFetchingLocation(true);
    setErrors((prev) => ({ ...prev, location: undefined }));
    // Simulate GPS fetch
    setTimeout(() => {
      setLocation({ lat: 28.6139, lng: 77.2090 });
      setIsFetchingLocation(false);
    }, 1500);
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    let isValid = true;

    if (!managerName.trim()) {
      newErrors.managerName = 'Manager Name is required';
      isValid = false;
    }
    if (!shopName.trim()) {
      newErrors.shopName = 'Shop Name is required';
      isValid = false;
    }
    if (!shopType) {
      newErrors.shopType = 'Please select a shop size';
      isValid = false;
    }
    if (!location) {
      newErrors.location = 'Location is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate network request before callback
      setTimeout(() => {
        onSubmit({
          managerName,
          shopName,
          shopType: shopType as ShopType,
          latitude: location!.lat,
          longitude: location!.lng,
        });
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const isFormComplete = managerName.trim() !== '' && shopName.trim() !== '' && shopType !== null && location !== null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoZeu}>Zeu</Text>
            <Text style={styles.logoDot}>.</Text>
          </View>
          <Text style={styles.subtitle}>Smart Inventory Onboarding</Text>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressStepActive} />
            <View style={styles.progressLine} />
            <View style={styles.progressStepInactive} />
          </View>
          <Text style={styles.progressText}>Step 1 of 2: Shop Details</Text>
        </View>

        <View style={styles.formSection}>
          {/* Manager Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Manager Name</Text>
            <View style={[
              styles.inputContainer,
              focusedField === 'manager' && styles.inputContainerFocused,
              errors.managerName ? styles.inputContainerError : null
            ]}>
              <User size={20} color={focusedField === 'manager' ? '#6C5CE7' : '#8B8BA3'} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#8B8BA3"
                value={managerName}
                onChangeText={(text) => {
                  setManagerName(text);
                  if (errors.managerName) setErrors(prev => ({ ...prev, managerName: undefined }));
                }}
                onFocus={() => setFocusedField('manager')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.managerName && <Text style={styles.errorText}>{errors.managerName}</Text>}
          </View>

          {/* Shop Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Shop Name</Text>
            <View style={[
              styles.inputContainer,
              focusedField === 'shop' && styles.inputContainerFocused,
              errors.shopName ? styles.inputContainerError : null
            ]}>
              <Store size={20} color={focusedField === 'shop' ? '#6C5CE7' : '#8B8BA3'} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter shop name"
                placeholderTextColor="#8B8BA3"
                value={shopName}
                onChangeText={(text) => {
                  setShopName(text);
                  if (errors.shopName) setErrors(prev => ({ ...prev, shopName: undefined }));
                }}
                onFocus={() => setFocusedField('shop')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            {errors.shopName && <Text style={styles.errorText}>{errors.shopName}</Text>}
          </View>

          {/* Shop Type Selector */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Shop Size</Text>
            <View style={styles.shopTypeContainer}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  styles.shopTypeCard,
                  shopType === 'small' && styles.shopTypeCardActive
                ]}
                onPress={() => {
                  setShopType('small');
                  if (errors.shopType) setErrors(prev => ({ ...prev, shopType: undefined }));
                }}
              >
                <ShoppingBag size={24} color={shopType === 'small' ? '#00D2FF' : '#8B8BA3'} />
                <Text style={[styles.shopTypeText, shopType === 'small' && styles.shopTypeTextActive]}>Small</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  styles.shopTypeCard,
                  shopType === 'medium' && styles.shopTypeCardActive
                ]}
                onPress={() => {
                  setShopType('medium');
                  if (errors.shopType) setErrors(prev => ({ ...prev, shopType: undefined }));
                }}
              >
                <ShoppingCart size={24} color={shopType === 'medium' ? '#00D2FF' : '#8B8BA3'} />
                <Text style={[styles.shopTypeText, shopType === 'medium' && styles.shopTypeTextActive]}>Medium</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  styles.shopTypeCard,
                  shopType === 'large' && styles.shopTypeCardActive
                ]}
                onPress={() => {
                  setShopType('large');
                  if (errors.shopType) setErrors(prev => ({ ...prev, shopType: undefined }));
                }}
              >
                <Warehouse size={24} color={shopType === 'large' ? '#00D2FF' : '#8B8BA3'} />
                <Text style={[styles.shopTypeText, shopType === 'large' && styles.shopTypeTextActive]}>Large</Text>
              </TouchableOpacity>
            </View>
            {errors.shopType && <Text style={styles.errorText}>{errors.shopType}</Text>}
          </View>

          {/* Location Section */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Shop Location</Text>
            {location ? (
              <View style={styles.locationSuccessCard}>
                <View style={styles.locationSuccessLeft}>
                  <CheckCircle size={24} color="#00E676" />
                  <View style={styles.locationSuccessTextContainer}>
                    <Text style={styles.locationSuccessTitle}>Location Fetched</Text>
                    <Text style={styles.locationSuccessSubtitle}>
                      Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity 
                  onPress={handleFetchLocation}
                  disabled={isFetchingLocation}
                >
                  <Text style={styles.retakeLocationText}>Update</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={[styles.locationButton, errors.location ? styles.inputContainerError : null]}
                activeOpacity={0.7}
                onPress={handleFetchLocation}
                disabled={isFetchingLocation}
              >
                {isFetchingLocation ? (
                  <ActivityIndicator size="small" color="#00D2FF" />
                ) : (
                  <>
                    <MapPin size={20} color="#00D2FF" />
                    <Text style={styles.locationButtonText}>Fetch My Location</Text>
                  </>
                )}
              </TouchableOpacity>
            )}
            {errors.location && !location && <Text style={styles.errorText}>{errors.location}</Text>}
          </View>
        </View>

        {/* Summary Card */}
        {isFormComplete && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Profile Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Manager</Text>
              <Text style={styles.summaryValue}>{managerName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shop</Text>
              <Text style={styles.summaryValue}>{shopName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Size</Text>
              <Text style={[styles.summaryValue, {textTransform: 'capitalize'}]}>{shopType}</Text>
            </View>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          activeOpacity={0.8}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <Text style={styles.submitButtonText}>Analyze My Shop & Build Inventory</Text>
              <ArrowRight size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
            </>
          )}
        </TouchableOpacity>
        
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  scrollContent: {
    padding: 24,
    flexGrow: 1,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoZeu: {
    fontSize: 42,
    fontWeight: '800',
    color: '#6C5CE7',
    letterSpacing: -1,
  },
  logoDot: {
    fontSize: 42,
    fontWeight: '900',
    color: '#00D2FF',
  },
  subtitle: {
    fontSize: 16,
    color: '#8B8BA3',
    marginTop: 8,
    fontWeight: '500',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
    width: '40%',
  },
  progressStepActive: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6C5CE7',
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#1E1E2E',
    marginHorizontal: 4,
  },
  progressStepInactive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1E1E2E',
  },
  progressText: {
    fontSize: 12,
    color: '#8B8BA3',
    fontWeight: '600',
  },
  formSection: {
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputContainerFocused: {
    borderColor: '#6C5CE7',
    backgroundColor: '#1A1A2E',
  },
  inputContainerError: {
    borderColor: '#FF5252',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    height: '100%',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 12,
    marginLeft: 4,
    marginTop: -4,
  },
  shopTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  shopTypeCard: {
    flex: 1,
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  shopTypeCardActive: {
    borderColor: '#00D2FF',
    backgroundColor: '#0A1A2F',
    shadowColor: '#00D2FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  shopTypeText: {
    color: '#8B8BA3',
    fontSize: 12,
    fontWeight: '600',
  },
  shopTypeTextActive: {
    color: '#00D2FF',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#14141F',
    borderWidth: 1,
    borderColor: '#1E1E2E',
    borderRadius: 16,
    height: 56,
    gap: 12,
  },
  locationButtonText: {
    color: '#00D2FF',
    fontSize: 16,
    fontWeight: '600',
  },
  locationSuccessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0A2616',
    borderWidth: 1,
    borderColor: '#00E676',
    borderRadius: 16,
    padding: 16,
  },
  locationSuccessLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationSuccessTextContainer: {
    gap: 4,
  },
  locationSuccessTitle: {
    color: '#00E676',
    fontWeight: '600',
    fontSize: 14,
  },
  locationSuccessSubtitle: {
    color: '#A0D8B3',
    fontSize: 12,
  },
  retakeLocationText: {
    color: '#8B8BA3',
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  summaryCard: {
    marginTop: 32,
    backgroundColor: '#14141F',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1E1E2E',
    gap: 12,
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: '#8B8BA3',
    fontSize: 14,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#6C5CE7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    height: 60,
    marginTop: 40,
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#4A3E9D',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 40,
  }
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Platform } from 'react-native';
import ShopProfileForm, { ShopProfileData } from './screens/ShopProfileForm';
import InventoryPreview from './screens/InventoryPreview';
import { CheckCircle, Store } from 'lucide-react-native';

export default function App() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shopData, setShopData] = useState<ShopProfileData | null>(null);
  const [syncId, setSyncId] = useState<string | null>(null);

  const handleProfileSubmit = (data: ShopProfileData) => {
    setShopData(data);
    setStep(2);
  };

  const handleConfirmSync = (completedSyncId: string) => {
    setSyncId(completedSyncId);
    setStep(3);
  };

  const handleReset = () => {
    setShopData(null);
    setSyncId(null);
    setStep(1);
  };

  if (step === 1) {
    return <ShopProfileForm onSubmit={handleProfileSubmit} />;
  }

  if (step === 2 && shopData) {
    return (
      <InventoryPreview
        shopData={shopData}
        onBack={() => setStep(1)}
        onConfirm={handleConfirmSync}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <View style={styles.successCard}>
        <CheckCircle color="#00E676" size={72} style={styles.icon} />
        <Text style={styles.title}>Inventory Live on Zeu!</Text>
        <Text style={styles.subtitle}>
          {shopData?.shopName} is now synced with the Zeu Customer App.
        </Text>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Sync Reference ID</Text>
          <Text style={styles.infoValue}>{syncId}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleReset} activeOpacity={0.8}>
          <Store color="#FFFFFF" size={20} style={{ marginRight: 8 }} />
          <Text style={styles.buttonText}>Onboard Another Shop</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successCard: {
    backgroundColor: '#14141F',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 420,
    borderWidth: 1,
    borderColor: '#1E1E2E',
  },
  icon: {
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#8B8BA3',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: '#0A0A0F',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#1E1E2E',
  },
  infoLabel: {
    color: '#8B8BA3',
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoValue: {
    color: '#00D2FF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  button: {
    backgroundColor: '#6C5CE7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

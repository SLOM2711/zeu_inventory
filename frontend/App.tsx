import React, { useState } from 'react';
import { Platform } from 'react-native';
import ShopProfileForm, { ShopProfileData } from './screens/ShopProfileForm';
import InventoryPreview, { ShopRecord } from './screens/InventoryPreview';
import SoftLaunchStatus from './screens/SoftLaunchStatus';

export default function App() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shopData, setShopData] = useState<ShopProfileData | null>(null);
  const [shopRecord, setShopRecord] = useState<ShopRecord | null>(null);

  const handleProfileSubmit = (data: ShopProfileData) => {
    setShopData(data);
    setStep(2);
  };

  const handleConfirmSync = (record: ShopRecord) => {
    setShopRecord(record);
    setStep(3);
  };

  const handleReset = () => {
    setShopData(null);
    setShopRecord(null);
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

  if (step === 3 && shopRecord) {
    return (
      <SoftLaunchStatus
        shopRecord={shopRecord}
        onReset={handleReset}
      />
    );
  }

  return null;
}

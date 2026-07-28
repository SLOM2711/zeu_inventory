import React, { useState } from 'react';
import ShopProfileForm from './screens/ShopProfileForm';
import InventoryPreview from './screens/InventoryPreview';
import SoftLaunchStatus from './screens/SoftLaunchStatus';

export default function App() {
  const [step, setStep] = useState(1);
  const [shopData, setShopData] = useState(null);
  const [shopRecord, setShopRecord] = useState(null);

  const handleProfileSubmit = (data) => {
    setShopData(data);
    setStep(2);
  };

  const handleConfirmSync = (record) => {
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

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Platform,
  StatusBar
} from 'react-native';
import {
  Shield,
  MapPin,
  Package,
  Clock,
  CheckCircle,
  Circle,
  Store,
  Phone,
  User,
  Navigation,
  Check
} from 'lucide-react-native';

interface ShopRecord {
  shopId: string;
  syncId: string;
  managerName: string;
  shopName: string;
  mobileNumber: string;
  shopType: 'small' | 'medium' | 'large';
  latitude: number;
  longitude: number;
  fullAddress: string;
  totalCuratedProducts: number;
  verificationStatus: 'SOFT_LAUNCH' | 'VERIFIED' | 'SUSPENDED' | 'REJECTED';
  deliveryRadiusKm: number;
  dailyOrderCap: number | null;
  isBadgeVerified: boolean;
  adminReviewNotes: string;
  createdAt: string;
  updatedAt: string;
}

interface SoftLaunchStatusProps {
  shopRecord: ShopRecord;
  onReset: () => void;
}

const COLORS = {
  background: '#0A0A0F',
  accentPrimary: '#6C5CE7',
  accentSecondary: '#00D2FF',
  cardBackground: '#14141F',
  textPrimary: '#FFFFFF',
  textSecondary: '#8B8BA3',
  border: '#1E1E2E',
  success: '#00E676',
  warning: '#FFD700',
  error: '#FF5252',
};

const formatDate = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return dateString;
  }
};

const formatPhone = (phone: string) => {
  if (phone.length === 10) {
    return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return phone;
};

export const SoftLaunchStatus: React.FC<SoftLaunchStatusProps> = ({
  shopRecord,
  onReset,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* HEADER SECTION */}
        <View style={styles.headerContainer}>
          <View style={styles.brandContainer}>
            <Text style={styles.brandTextZ}>Z</Text>
            <Text style={styles.brandTextEu}>eu</Text>
          </View>
          <Text style={styles.heroTitle}>🎉 Your Shop is Live on Zeu!</Text>
          <View style={styles.liveBadgeContainer}>
            <View style={styles.pulseContainer}>
              <View style={styles.pulseOuter} />
              <View style={styles.pulseInner} />
            </View>
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>

        {/* SOFT-LAUNCH RESTRICTIONS CARD */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Shield color={COLORS.warning} size={24} />
            <Text style={styles.cardTitleWarning}>Soft-Launch Mode Active</Text>
          </View>
          
          <View style={styles.restrictionRow}>
            <View style={styles.restrictionIconContainer}>
              <MapPin color={COLORS.textSecondary} size={18} />
            </View>
            <View style={styles.restrictionTextContainer}>
              <Text style={styles.restrictionLabel}>Delivery Radius</Text>
              <Text style={styles.restrictionValue}>{shopRecord.deliveryRadiusKm.toFixed(1)} km</Text>
            </View>
          </View>
          
          <View style={styles.restrictionRow}>
            <View style={styles.restrictionIconContainer}>
              <Package color={COLORS.textSecondary} size={18} />
            </View>
            <View style={styles.restrictionTextContainer}>
              <Text style={styles.restrictionLabel}>Daily Order Cap</Text>
              <Text style={styles.restrictionValue}>
                {shopRecord.dailyOrderCap === null ? 'Unlimited' : `${shopRecord.dailyOrderCap} orders/day`}
              </Text>
            </View>
          </View>
          
          <View style={[styles.restrictionRow, styles.lastRestrictionRow]}>
            <View style={styles.restrictionIconContainer}>
              <Clock color={COLORS.warning} size={18} />
            </View>
            <View style={styles.restrictionTextContainer}>
              <Text style={styles.restrictionLabel}>Status</Text>
              <Text style={[styles.restrictionValue, { color: COLORS.warning }]}>Pending Verification</Text>
            </View>
          </View>
        </View>

        {/* VERIFICATION JOURNEY TIMELINE */}
        <View style={styles.timelineContainer}>
          <Text style={styles.sectionTitle}>Verification Journey</Text>
          
          {/* Step 1 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineIconContainer}>
              <View style={styles.iconCircleSuccess}>
                <Check color={COLORS.background} size={14} />
              </View>
              <View style={styles.timelineLineCompleted} />
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitle}>Smart Inventory Created</Text>
              <Text style={styles.timelineDescription}>{shopRecord.totalCuratedProducts} products auto-selected</Text>
            </View>
          </View>
          
          {/* Step 2 */}
          <View style={styles.timelineItem}>
            <View style={styles.timelineIconContainer}>
              <View style={styles.iconCircleWarning}>
                <Circle color={COLORS.background} size={14} fill={COLORS.background} />
              </View>
              <View style={styles.timelineLinePending} />
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitleActive}>Soft-Launch Active</Text>
              <Text style={styles.timelineDescription}>Visible to customers within {shopRecord.deliveryRadiusKm} km</Text>
            </View>
          </View>
          
          {/* Step 3 */}
          <View style={[styles.timelineItem, styles.lastTimelineItem]}>
            <View style={styles.timelineIconContainer}>
              <View style={styles.iconCirclePending}>
                <Circle color={COLORS.textSecondary} size={14} />
              </View>
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitlePending}>Full Verification</Text>
              <Text style={styles.timelineDescription}>Zeu team reviewing • Full 5 km unlock + Verified Badge</Text>
            </View>
          </View>
        </View>

        {/* SHOP DETAILS SUMMARY CARD */}
        <View style={styles.card}>
          <Text style={styles.shopNameLarge}>{shopRecord.shopName}</Text>
          
          <View style={styles.badgeContainer}>
            <View style={styles.shopTypeBadge}>
              <Text style={styles.shopTypeBadgeText}>{shopRecord.shopType.toUpperCase()}</Text>
            </View>
            {shopRecord.isBadgeVerified && (
              <View style={styles.verifiedBadge}>
                <CheckCircle color={COLORS.success} size={12} />
                <Text style={styles.verifiedBadgeText}>VERIFIED</Text>
              </View>
            )}
          </View>

          <View style={styles.detailRow}>
            <User color={COLORS.textSecondary} size={16} />
            <Text style={styles.detailText}>{shopRecord.managerName}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Phone color={COLORS.textSecondary} size={16} />
            <Text style={styles.detailText}>{formatPhone(shopRecord.mobileNumber)}</Text>
          </View>
          
          <View style={styles.detailRowAddress}>
            <Navigation color={COLORS.textSecondary} size={16} style={{ marginTop: 2 }} />
            <Text style={styles.detailTextAddress}>{shopRecord.fullAddress}</Text>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Sync ID:</Text>
            <Text style={styles.syncIdText}>{shopRecord.syncId}</Text>
          </View>
          
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Created:</Text>
            <Text style={styles.metaValue}>{formatDate(shopRecord.createdAt)}</Text>
          </View>
        </View>

        {/* BOTTOM ACTIONS */}
        <TouchableOpacity style={styles.primaryButton} onPress={onReset} activeOpacity={0.8}>
          <Store color={COLORS.textPrimary} size={20} style={styles.buttonIcon} />
          <Text style={styles.primaryButtonText}>Onboard Another Shop</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    padding: 20,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: Platform.OS === 'android' ? 20 : 10,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  brandTextZ: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.accentPrimary,
    fontStyle: 'italic',
  },
  brandTextEu: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.accentSecondary,
    fontStyle: 'italic',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  liveBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.3)',
  },
  pulseContainer: {
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  pulseOuter: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.success,
    opacity: 0.4,
  },
  pulseInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
  },
  liveText: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  cardTitleWarning: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.warning,
    marginLeft: 12,
  },
  restrictionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  lastRestrictionRow: {
    marginBottom: 0,
  },
  restrictionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(30, 30, 46, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  restrictionTextContainer: {
    flex: 1,
  },
  restrictionLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  restrictionValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  timelineContainer: {
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: 70,
  },
  lastTimelineItem: {
    minHeight: 0,
  },
  timelineIconContainer: {
    width: 24,
    alignItems: 'center',
    marginRight: 16,
  },
  iconCircleSuccess: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  iconCircleWarning: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.warning,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  iconCirclePending: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  timelineLineCompleted: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.success,
    marginTop: -12,
    marginBottom: -12,
    zIndex: 1,
  },
  timelineLinePending: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginTop: -12,
    marginBottom: -12,
    zIndex: 1,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 24,
    paddingTop: 2,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  timelineTitleActive: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.warning,
    marginBottom: 4,
  },
  timelineTitlePending: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  timelineDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  shopNameLarge: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  badgeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  shopTypeBadge: {
    backgroundColor: 'rgba(108, 92, 231, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(108, 92, 231, 0.4)',
  },
  shopTypeBadgeText: {
    color: COLORS.accentPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.3)',
    gap: 4,
  },
  verifiedBadgeText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '700',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  detailRowAddress: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  detailTextAddress: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  metaValue: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  syncIdText: {
    fontSize: 12,
    color: COLORS.accentSecondary,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: COLORS.accentPrimary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacer: {
    height: 40,
  }
});

export default SoftLaunchStatus;

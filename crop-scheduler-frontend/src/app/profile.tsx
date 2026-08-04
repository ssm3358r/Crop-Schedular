import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/components/auth/AuthProvider';
import { colors } from '@/constants/colors';
import type { AuthUser } from '@/types/auth';

type AccountUser = AuthUser & {
  date_joined?: string | null;
};

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'FP'
  );
}

function formatJoinedDate(value?: string | null) {
  if (!value) {
    return 'New member';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'New member';
  }

  return `Member since ${new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    year: 'numeric',
  }).format(date)}`;
}

function DetailRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <MaterialCommunityIcons name={icon} size={19} color={colors.primary} />
      </View>
      <View style={styles.detailCopy}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text numberOfLines={2} style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

function SettingRow({
  icon,
  label,
  description,
  onPress,
}: {
  icon: IconName;
  label: string;
  description: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.settingRow, pressed && styles.pressed]}>
      <View style={styles.settingIcon}>
        <MaterialCommunityIcons name={icon} size={21} color={colors.primary} />
      </View>
      <View style={styles.settingCopy}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={23} color={colors.muted} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { session, logout, updateUser } = useAuth();
  const user = session?.user as AccountUser | undefined;
  const farmer = user?.farmer_profile;
  const fullName = farmer?.name?.trim() || [user?.first_name, user?.last_name].filter(Boolean).join(' ').trim() || 'Farmer';
  const phone = farmer?.phone?.trim() || user?.username || 'Phone number not added';
  const crop = farmer?.crop_name?.trim() || 'Choose your main crop';
  const landArea = farmer?.land_area ? `${farmer.land_area} acres` : 'Add land area';
  const location = [farmer?.village, farmer?.district, farmer?.state].filter(Boolean).join(', ') || 'Add your farm location';

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(fullName);
  const [editPhone, setEditPhone] = useState(farmer?.phone || user?.username || '');
  const [editState, setEditState] = useState(farmer?.state || '');
  const [editDistrict, setEditDistrict] = useState(farmer?.district || '');
  const [editVillage, setEditVillage] = useState(farmer?.village || '');
  const [editLandArea, setEditLandArea] = useState(farmer?.land_area || '');
  const [editCrop, setEditCrop] = useState(farmer?.crop_name || '');
  const [isSaving, setIsSaving] = useState(false);

  function openEditModal() {
    setEditName(fullName);
    setEditPhone(farmer?.phone || user?.username || '');
    setEditState(farmer?.state || '');
    setEditDistrict(farmer?.district || '');
    setEditVillage(farmer?.village || '');
    setEditLandArea(farmer?.land_area || '');
    setEditCrop(farmer?.crop_name || '');
    setIsEditing(true);
  }

  async function handleSaveProfile() {
    if (!editName.trim()) {
      Alert.alert('Required Field', 'Please enter your full name.');
      return;
    }

    try {
      setIsSaving(true);
      await updateUser({
        name: editName.trim(),
        phone: editPhone.trim(),
        state: editState.trim(),
        district: editDistrict.trim(),
        village: editVillage.trim(),
        land_area: editLandArea.trim() || null,
        crop_name: editCrop.trim(),
      });
      setIsEditing(false);
      Alert.alert('Success', 'Your personal details have been updated successfully.');
    } catch {
      Alert.alert('Error', 'Could not save profile changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  function showPendingAction(title: string) {
    Alert.alert(title, 'This feature will be available soon.');
  }

  function confirmLogout() {
    Alert.alert('Log out?', 'You can sign in again anytime.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/welcome');
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable accessibilityLabel="Go back" hitSlop={10} onPress={() => router.back()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={23} color={colors.text} />
          </Pressable>
          <Text style={styles.topTitle}>My Profile</Text>
          <Pressable accessibilityLabel="Edit profile" hitSlop={10} onPress={openEditModal} style={styles.editButton}>
            <MaterialCommunityIcons name="pencil-outline" size={20} color={colors.primary} />
          </Pressable>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroGlowOne} />
          <View style={styles.heroGlowTwo} />
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(fullName)}</Text>
            </View>
          </View>
          <View style={styles.verifiedBadge}>
            <MaterialCommunityIcons name="check-decagram" size={18} color={colors.accent} />
          </View>
          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.memberText}>{formatJoinedDate(user?.date_joined)}</Text>
          <View style={styles.farmerBadge}>
            <MaterialCommunityIcons name="sprout" size={15} color="#DFF3D4" />
            <Text style={styles.farmerBadgeText}>FPS Farmer</Text>
          </View>
        </View>

        <Text style={styles.sectionEyebrow}>FARM SNAPSHOT</Text>
        <View style={styles.snapshotGrid}>
          <View style={[styles.snapshotCard, styles.cropCard]}>
            <View style={styles.snapshotIcon}><MaterialCommunityIcons name="sprout" size={21} color={colors.primary} /></View>
            <Text style={styles.snapshotLabel}>PRIMARY CROP</Text>
            <Text numberOfLines={1} style={styles.snapshotValue}>{crop}</Text>
          </View>
          <View style={[styles.snapshotCard, styles.landCard]}>
            <View style={[styles.snapshotIcon, styles.landIcon]}><MaterialCommunityIcons name="map-marker-radius-outline" size={21} color="#BD6A00" /></View>
            <Text style={styles.snapshotLabel}>LAND AREA</Text>
            <Text numberOfLines={1} style={styles.snapshotValue}>{landArea}</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Personal details</Text>
          <Pressable onPress={openEditModal}><Text style={styles.editText}>Edit</Text></Pressable>
        </View>
        <View style={styles.panel}>
          <DetailRow icon="phone-outline" label="Phone number" value={phone} />
          <View style={styles.divider} />
          <DetailRow icon="map-marker-outline" label="Farm location" value={location} />
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Preferences</Text>
        </View>
        <View style={styles.panel}>
          <SettingRow icon="translate" label="Language" description="English" onPress={() => showPendingAction('Change Language')} />
          <View style={styles.divider} />
          <SettingRow icon="cloud-sync-outline" label="Sync farm data" description="Keep your data available offline" onPress={() => showPendingAction('Sync Offline Data')} />
          <View style={styles.divider} />
          <SettingRow icon="shield-check-outline" label="Privacy & security" description="Manage your account settings" onPress={() => showPendingAction('Privacy & Security')} />
        </View>

        <Pressable onPress={confirmLogout} style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}>
          <MaterialCommunityIcons name="logout-variant" size={21} color={colors.danger} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
        <Text style={styles.versionText}>Farm Prosperity Solutions · v{Constants.expoConfig?.version || '1.0.0'}</Text>
      </ScrollView>

      <Modal animationType="slide" transparent visible={isEditing} onRequestClose={() => setIsEditing(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Personal Details</Text>
              <Pressable onPress={() => setIsEditing(false)} hitSlop={10}>
                <MaterialCommunityIcons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>

            <ScrollView style={styles.modalForm} showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput style={styles.modalInput} value={editName} onChangeText={setEditName} placeholder="Enter your full name" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput style={styles.modalInput} value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" placeholder="Enter phone number" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>State</Text>
              <TextInput style={styles.modalInput} value={editState} onChangeText={setEditState} placeholder="e.g. Telangana" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>District</Text>
              <TextInput style={styles.modalInput} value={editDistrict} onChangeText={setEditDistrict} placeholder="e.g. Warangal" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>Village</Text>
              <TextInput style={styles.modalInput} value={editVillage} onChangeText={setEditVillage} placeholder="Enter village name" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>Land Area (acres)</Text>
              <TextInput style={styles.modalInput} value={editLandArea} onChangeText={setEditLandArea} keyboardType="numeric" placeholder="e.g. 2.5" placeholderTextColor="#999" />

              <Text style={styles.inputLabel}>Primary Crop</Text>
              <TextInput style={styles.modalInput} value={editCrop} onChangeText={setEditCrop} placeholder="e.g. Cotton / Chilli" placeholderTextColor="#999" />
            </ScrollView>

            <View style={styles.modalActions}>
              <Pressable style={styles.cancelModalButton} onPress={() => setIsEditing(false)}>
                <Text style={styles.cancelModalText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.saveModalButton, isSaving && styles.pressed]} onPress={handleSaveProfile} disabled={isSaving}>
                <Text style={styles.saveModalText}>{isSaving ? 'Saving...' : 'Save Changes'}</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 42 },
  topBar: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  topTitle: { color: colors.text, fontSize: 21, fontWeight: '900' },
  backButton: { alignItems: 'center', backgroundColor: colors.card, borderColor: colors.line, borderRadius: 17, borderWidth: 1, height: 46, justifyContent: 'center', width: 46 },
  editButton: { alignItems: 'center', backgroundColor: colors.mint, borderRadius: 17, height: 46, justifyContent: 'center', width: 46 },
  heroCard: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 28, minHeight: 254, overflow: 'hidden', paddingTop: 29, shadowColor: colors.shadow, shadowOffset: { width: 0, height: 13 }, shadowOpacity: 0.24, shadowRadius: 20, elevation: 8 },
  heroGlowOne: { backgroundColor: '#5DA760', borderRadius: 120, height: 220, opacity: 0.34, position: 'absolute', right: -76, top: -106, width: 220 },
  heroGlowTwo: { backgroundColor: '#164D2A', borderRadius: 110, bottom: -112, height: 220, left: -80, opacity: 0.5, position: 'absolute', width: 220 },
  avatarRing: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.18)', borderColor: 'rgba(255,255,255,0.45)', borderRadius: 53, borderWidth: 1, height: 106, justifyContent: 'center', width: 106 },
  avatar: { alignItems: 'center', backgroundColor: '#E8F5E9', borderRadius: 44, height: 88, justifyContent: 'center', width: 88 },
  avatarText: { color: colors.primary, fontSize: 29, fontWeight: '900' },
  verifiedBadge: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 15, bottom: 0, height: 30, justifyContent: 'center', marginLeft: 62, position: 'absolute', top: 105, width: 30 },
  name: { color: '#FFFFFF', fontSize: 25, fontWeight: '900', marginTop: 14 },
  memberText: { color: '#D8EBD9', fontSize: 13, fontWeight: '700', marginTop: 5 },
  farmerBadge: { alignItems: 'center', backgroundColor: 'rgba(11,50,27,0.42)', borderColor: 'rgba(223,243,212,0.28)', borderRadius: 999, borderWidth: 1, flexDirection: 'row', gap: 6, marginTop: 15, paddingHorizontal: 13, paddingVertical: 7 },
  farmerBadgeText: { color: '#E7F6E2', fontSize: 12, fontWeight: '900' },
  sectionEyebrow: { color: colors.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1.1, marginBottom: 10, marginTop: 25 },
  snapshotGrid: { flexDirection: 'row', gap: 12 },
  snapshotCard: { borderRadius: 20, flex: 1, minHeight: 137, padding: 15 },
  cropCard: { backgroundColor: '#E8F5E9' },
  landCard: { backgroundColor: '#FFF3E0' },
  snapshotIcon: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 13, height: 39, justifyContent: 'center', width: 39 },
  landIcon: { backgroundColor: '#FFF9F0' },
  snapshotLabel: { color: colors.muted, fontSize: 10, fontWeight: '900', letterSpacing: 0.8, marginTop: 14 },
  snapshotValue: { color: colors.text, fontSize: 15, fontWeight: '900', marginTop: 5 },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, marginTop: 25 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '900' },
  editText: { color: colors.primary, fontSize: 14, fontWeight: '900' },
  panel: { backgroundColor: colors.card, borderColor: colors.line, borderRadius: 21, borderWidth: 1, paddingHorizontal: 16, shadowColor: colors.shadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.05, shadowRadius: 14, elevation: 2 },
  detailRow: { alignItems: 'center', flexDirection: 'row', minHeight: 73 },
  detailIcon: { alignItems: 'center', backgroundColor: colors.mint, borderRadius: 14, height: 42, justifyContent: 'center', width: 42 },
  detailCopy: { flex: 1, marginLeft: 13 },
  detailLabel: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  detailValue: { color: colors.text, fontSize: 15, fontWeight: '900', marginTop: 3 },
  divider: { backgroundColor: colors.line, height: 1, marginLeft: 55 },
  settingRow: { alignItems: 'center', flexDirection: 'row', minHeight: 75 },
  settingIcon: { alignItems: 'center', backgroundColor: colors.mint, borderRadius: 14, height: 43, justifyContent: 'center', width: 43 },
  settingCopy: { flex: 1, marginLeft: 13 },
  settingLabel: { color: colors.text, fontSize: 15, fontWeight: '900' },
  settingDescription: { color: colors.muted, fontSize: 12, fontWeight: '600', marginTop: 3 },
  logoutButton: { alignItems: 'center', backgroundColor: '#FFF3F2', borderColor: '#FFD4D0', borderRadius: 19, borderWidth: 1, flexDirection: 'row', gap: 9, justifyContent: 'center', marginTop: 25, minHeight: 57 },
  logoutText: { color: colors.danger, fontSize: 16, fontWeight: '900' },
  versionText: { color: colors.muted, fontSize: 11, fontWeight: '700', marginTop: 18, textAlign: 'center' },
  pressed: { opacity: 0.72 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContainer: { backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '85%', padding: 22 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { color: colors.text, fontSize: 20, fontWeight: '900' },
  modalForm: { marginBottom: 16 },
  inputLabel: { color: colors.text, fontSize: 14, fontWeight: '700', marginTop: 12, marginBottom: 6 },
  modalInput: { backgroundColor: colors.background, borderColor: colors.line, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  cancelModalButton: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.line, alignItems: 'center' },
  cancelModalText: { color: colors.text, fontWeight: '800', fontSize: 15 },
  saveModalButton: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center' },
  saveModalText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15 },
});

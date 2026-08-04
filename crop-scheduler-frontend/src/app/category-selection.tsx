import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdvisoryCategoryCard } from '@/components/AdvisoryCategoryCard';
import { colors } from '@/constants/colors';
import type { HomeIconName } from '@/components/home/types';

type CropId = 'cotton' | 'chilli';
type CategoryId = 'pest' | 'disease' | 'nutrition';

type AdvisoryCategory = {
  id: CategoryId;
  title: string;
  description: string;
  color: string;
  iconName: HomeIconName;
  features: Array<{
    label: string;
    iconName: HomeIconName;
  }>;
};

const icons = {
  advisory: 'sprout',
  back: 'chevron-left',
  cotton: 'leaf',
  disease: 'virus-outline',
  dosage: 'flask-outline',
  fungus: 'shield-check-outline',
  home: 'home-outline',
  leaf: 'leaf',
  nutrition: 'water-outline',
  pest: 'bug-outline',
  play: 'play-circle-outline',
  product: 'shopping-outline',
  profile: 'account-outline',
  settings: 'cog-outline',
  symptoms: 'clipboard-pulse-outline',
} satisfies Record<string, HomeIconName>;

const stageLabels: Record<string, string> = {
  'early-growth': 'Early Growth',
  'seedling-establishment': 'Seedling & Establishment',
  vegetative: 'Vegetative',
  flowering: 'Flowering',
  'boll-development': 'Boll Development',
  'boll-maturity': 'Boll Maturity',
  nursery: 'Nursery',
  transplanting: 'Transplanting',
  'fruit-setting': 'Fruit Setting',
  'fruit-development': 'Fruit Development',
  harvesting: 'Harvesting',
};

const categories: AdvisoryCategory[] = [
  {
    id: 'pest',
    title: 'Pest Management',
    description: 'Identify insect pests, symptoms, damage and control measures.',
    color: '#D4A017',
    iconName: icons.pest,
    features: [
      { label: 'Pest Identification', iconName: icons.pest },
      { label: 'Symptoms', iconName: icons.symptoms },
      { label: 'Damage', iconName: icons.leaf },
      { label: 'FPS Recommended Products', iconName: icons.product },
    ],
  },
  {
    id: 'disease',
    title: 'Disease Management',
    description: 'Identify crop diseases and learn prevention and treatment methods.',
    color: '#D85B8F',
    iconName: icons.disease,
    features: [
      { label: 'Disease Identification', iconName: icons.disease },
      { label: 'Symptoms', iconName: icons.symptoms },
      { label: 'Prevention', iconName: icons.fungus },
      { label: 'FPS Recommended Fungicides', iconName: icons.product },
    ],
  },
  {
    id: 'nutrition',
    title: 'Nutrition Management',
    description: 'Stage-wise nutrition recommendations for better crop growth and yield.',
    color: '#0F6B3E',
    iconName: icons.nutrition,
    features: [
      { label: 'Nutrient Requirements', iconName: icons.leaf },
      { label: 'Deficiency Symptoms', iconName: icons.symptoms },
      { label: 'Dosage', iconName: icons.dosage },
      { label: 'FPS Nutrition Products', iconName: icons.product },
    ],
  },
];

const navItems = [
  { label: 'Home', icon: icons.home },
  { label: 'Advisory', icon: icons.advisory, active: true },
  { label: 'Videos', icon: icons.play },
  { label: 'Products', icon: icons.product },
  { label: 'Profile', icon: icons.profile },
];

function AppIcon({
  name,
  size = 22,
  color = colors.primary,
}: {
  name: HomeIconName;
  size?: number;
  color?: string;
}) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}

function HeroChip({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <View style={styles.heroChip}>
      {icon}
      <Text style={styles.heroChipText}>{label}</Text>
    </View>
  );
}

function HeroHeader({ cropName, stageName }: { cropName: string; stageName: string }) {
  return (
    <Animated.View entering={FadeInDown.duration(320)}>
      <LinearGradient colors={['#2E7D32', '#43A047']} style={styles.heroCard}>
        <View style={styles.heroCopy}>
          <Text style={styles.heroEyebrow}>CROP ADVISORY</Text>
          <Text style={styles.heroTitle}>{stageName}</Text>
          <Text style={styles.heroSubtitle}>{cropName} • Stage-wise recommendations</Text>
        </View>

        <View style={styles.heroChipRow}>
          <HeroChip label={cropName} icon={<AppIcon name={icons.cotton} size={12} color="#FFFFFF" />} />
          <HeroChip label={stageName} icon={<AppIcon name={icons.advisory} size={12} color="#FFFFFF" />} />
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

export default function CategorySelectionScreen() {
  const params = useLocalSearchParams<{ crop?: string; stage?: string }>();
  const crop: CropId = params.crop === 'chilli' ? 'chilli' : 'cotton';
  const cropName = crop === 'chilli' ? 'Chilli' : 'Cotton';
  const stageId = typeof params.stage === 'string' ? params.stage : 'boll-development';
  const stageName = stageLabels[stageId] ?? 'Boll Development';

  function openCategory(category: AdvisoryCategory) {
    if (category.id === 'nutrition') {
      router.push({ pathname: '/NutritionStagesScreen' as never, params: { cropType: crop } });
      return;
    }

    router.push({
      pathname: '/AdvisoryListScreen',
      params: { crop, stage: stageId, category: category.id },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <HeroHeader cropName={cropName} stageName={stageName} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Choose Advisory</Text>
          <Text style={styles.sectionSubtitle}>Select one category to explore detailed recommendations.</Text>
        </View>

        <View style={styles.cards}>
          {categories.map((category, index) => (
            <Animated.View key={category.id} entering={FadeInUp.delay(120 + index * 90).duration(320)}>
              <AdvisoryCategoryCard
                title={category.title}
                description={category.description}
                color={category.color}
                icon={<AppIcon name={category.iconName} size={22} color={category.color} />}
                features={category.features.map((feature) => ({
                  label: feature.label,
                  icon: <AppIcon name={feature.iconName} size={20} color={category.color} />,
                }))}
                onPress={() => openCategory(category)}
              />
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {navItems.map((item) => (
          <Pressable
            key={item.label}
            style={[styles.navItem, item.active && styles.navItemActive]}
            onPress={() => {
              const routes = { Home: '/home', Advisory: '/select-crop', Videos: '/learning-center', Products: '/ProductListScreen', Profile: '/profile' } as const;
              router.push(routes[item.label as keyof typeof routes]);
            }}>
            <AppIcon name={item.icon} size={22} color={item.active ? '#FFFFFF' : colors.inactive} />
            <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const shadow = {
  shadowColor: '#17231A',
  shadowOffset: { width: 0, height: 14 },
  shadowOpacity: 0.14,
  shadowRadius: 24,
  elevation: 8,
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7FAF7',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 126,
  },
  heroCard: {
    borderRadius: 24,
    minHeight: 152,
    overflow: 'hidden',
    paddingHorizontal: 18,
    paddingVertical: 18,
    ...shadow,
  },
  heroCopy: {
    gap: 4,
  },
  heroEyebrow: {
    color: '#DCEFD9',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 28,
    marginTop: 2,
  },
  heroSubtitle: {
    color: '#EFF8EE',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 18,
  },
  heroChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  heroChip: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  heroChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0,
  },
  sectionHeader: {
    marginTop: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0,
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0,
    marginTop: 4,
  },
  cards: {
    gap: 14,
  },
  bottomNav: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.card,
    borderColor: 'rgba(31,41,55,0.08)',
    borderRadius: 32,
    borderWidth: 1,
    bottom: 16,
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'space-between',
    padding: 10,
    position: 'absolute',
    width: '91%',
    ...shadow,
  },
  navItem: {
    alignItems: 'center',
    borderRadius: 28,
    flex: 1,
    gap: 5,
    justifyContent: 'center',
    minHeight: 64,
  },
  navItemActive: {
    backgroundColor: colors.primary,
  },
  navLabel: {
    color: '#6D716B',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  navLabelActive: {
    color: '#FFFFFF',
  },
});

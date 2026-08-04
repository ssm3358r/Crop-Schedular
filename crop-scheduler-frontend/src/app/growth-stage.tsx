import { router, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef } from 'react';

import { colors } from '@/constants/colors';
import type { HomeIconName } from '@/components/home/types';

const icons = {
  advisory: 'sprout',
  arrow: 'arrow-right',
  back: 'chevron-left',
  basket: 'basket-outline',
  cotton: 'leaf',
  flower: 'flower-outline',
  fruit: 'chili-mild-outline',
  home: 'home-outline',
  nursery: 'sprout-outline',
  play: 'play-circle-outline',
  product: 'shopping-outline',
  profile: 'account-outline',
  stage: 'leaf',
  transplant: 'seed-outline',
} satisfies Record<string, HomeIconName>;

type CropId = 'cotton' | 'chilli';

type GrowthStage = {
  id: string;
  name: string;
  description: string;
  estimated: string;
  chip: string;
  icon: HomeIconName;
  tint: string;
  accent: string;
};

const stageContent: Record<CropId, GrowthStage[]> = {
  cotton: [
    {
      id: 'early-growth',
      name: 'Early Growth',
      description: 'Healthy seed germination and establishment.',
      estimated: '0–20 Days',
      chip: '🌱 Germination',
      icon: icons.nursery,
      tint: '#DDEFE5',
      accent: '#0F4D2E',
    },
    {
      id: 'vegetative',
      name: 'Vegetative Stage',
      description: 'Rapid leaf and stem development.',
      estimated: '21–50 Days',
      chip: '🌿 Vegetative',
      icon: icons.stage,
      tint: '#DDEFE5',
      accent: '#3F7D57',
    },
    {
      id: 'flowering',
      name: 'Flowering Stage',
      description: 'Flower buds and flowering begin.',
      estimated: '51–70 Days',
      chip: '🌼 Flowering',
      icon: icons.flower,
      tint: '#FFF8E1',
      accent: '#D99900',
    },
    {
      id: 'boll-development',
      name: 'Boll Development',
      description: 'Bolls start developing.',
      estimated: '71–95 Days',
      chip: '🥜 Fruiting',
      icon: icons.cotton,
      tint: '#F7F6F2',
      accent: '#6E766F',
    },
    {
      id: 'boll-maturity',
      name: 'Boll Maturity',
      description: 'Crop is ready for harvesting.',
      estimated: '96–120 Days',
      chip: '🌾 Harvest',
      icon: icons.basket,
      tint: '#FFF3E4',
      accent: '#B7791F',
    },
  ],
  chilli: [
    {
      id: 'nursery',
      name: 'Nursery Stage',
      description: 'Strong seedlings begin with careful nursery care.',
      estimated: '0–15 Days',
      chip: '🌱 Germination',
      icon: icons.nursery,
      tint: '#DDEFE5',
      accent: '#0F4D2E',
    },
    {
      id: 'transplanting',
      name: 'Transplanting',
      description: 'Seedlings move to the main field for establishment.',
      estimated: '16–25 Days',
      chip: '🌿 Vegetative',
      icon: icons.transplant,
      tint: '#DDEFE5',
      accent: '#3F7D57',
    },
    {
      id: 'vegetative',
      name: 'Vegetative Stage',
      description: 'Leaf, branch and canopy growth accelerates.',
      estimated: '26–55 Days',
      chip: '🌿 Vegetative',
      icon: icons.stage,
      tint: '#DDEFE5',
      accent: '#0F4D2E',
    },
    {
      id: 'flowering',
      name: 'Flowering Stage',
      description: 'Flower initiation needs careful crop protection.',
      estimated: '56–75 Days',
      chip: '🌼 Flowering',
      icon: icons.flower,
      tint: '#FFF8E1',
      accent: '#D99900',
    },
    {
      id: 'fruit-setting',
      name: 'Fruit Setting',
      description: 'Flowers convert into young chilli fruits.',
      estimated: '76–95 Days',
      chip: '🥜 Fruiting',
      icon: icons.fruit,
      tint: '#FFEDE7',
      accent: '#E53935',
    },
    {
      id: 'fruit-development',
      name: 'Fruit Development',
      description: 'Fruit size, color and quality develop.',
      estimated: '96–115 Days',
      chip: '🥜 Fruiting',
      icon: icons.fruit,
      tint: '#FFF1E8',
      accent: '#F97316',
    },
    {
      id: 'harvesting',
      name: 'Harvesting',
      description: 'Pick mature fruits at the right marketable stage.',
      estimated: '116–130 Days',
      chip: '🌾 Harvest',
      icon: icons.basket,
      tint: '#FFF3E4',
      accent: '#B7791F',
    },
  ],
};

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

function StageCard({
  crop,
  item,
  index,
  isSelected,
}: {
  crop: CropId;
  item: GrowthStage;
  index: number;
  isSelected: boolean;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 260,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 260,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, index, translateY]);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY }] }}>
      <Pressable
        style={({ pressed }) => [styles.stageCard, isSelected && styles.activeCard, pressed && styles.cardPressed]}
        onPress={() =>
          router.push({
            pathname: '/category-selection',
            params: {
              crop,
              stage: item.id,
            },
          })
        }>
        {isSelected && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentBadgeText}>CURRENT</Text>
          </View>
        )}

        <View style={[styles.stageIconWrap, { backgroundColor: `${item.accent}14` }]}>
          <AppIcon name={item.icon} size={24} color={item.accent} />
        </View>

        <View style={styles.stageCopy}>
          <Text style={styles.stageTitle}>{item.name}</Text>
          <Text style={styles.stageDescription}>{item.description}</Text>
          <Text style={styles.durationText}>Estimated: {item.estimated}</Text>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{item.chip}</Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [styles.arrowButton, pressed && styles.arrowButtonPressed]}
          onPress={() =>
            router.push({
              pathname: '/category-selection',
              params: {
                crop,
                stage: item.id,
              },
            })
          }>
          <AppIcon name={icons.arrow} size={18} color="#FFFFFF" />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

export default function GrowthStageScreen() {
  const params = useLocalSearchParams<{ crop?: string; stage?: string }>();
  const crop: CropId = params.crop === 'chilli' ? 'chilli' : 'cotton';
  const cropName = crop === 'chilli' ? 'Chilli' : 'Cotton';
  const selectedStageId = typeof params.stage === 'string' ? params.stage : undefined;
  const stages = stageContent[crop];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.appBar}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <AppIcon name={icons.back} color={colors.text} />
          </Pressable>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Growth Stage</Text>
            <Text style={styles.subtitle}>Select your crop&apos;s current stage.</Text>
          </View>
        </View>

        <LinearGradient colors={['#2E7D32', '#43A047']} style={styles.heroCard}>
          <View style={styles.heroCopy}>
            <Text style={styles.heroCrop}>{cropName}</Text>
            <Text style={styles.heroTitle}>Current Crop</Text>
            <Text style={styles.heroText}>
              Choose your crop&apos;s current growth stage to receive personalized recommendations.
            </Text>
          </View>

          <View style={styles.heroIllustration} pointerEvents="none">
            <View style={styles.heroLeaf} />
            <View style={[styles.heroLeaf, styles.heroLeafAlt]} />
            <View style={styles.heroStem} />
            <View style={styles.heroPot} />
          </View>
        </LinearGradient>

        <View style={styles.sectionHeader}>
          <View style={styles.sectionCopy}>
            <Text style={styles.sectionTitle}>Growth stages</Text>
            <Text style={styles.sectionSubtitle}>Pick the stage that fits your field right now.</Text>
          </View>
          <View style={styles.countPill}>
            <Text style={styles.countText}>{stages.length} stages</Text>
          </View>
        </View>

        <View style={styles.stageList}>
          {stages.map((stage, index) => (
            <StageCard
              key={stage.id}
              crop={crop}
              item={stage}
              index={index}
              isSelected={selectedStageId === stage.id}
            />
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
            <AppIcon name={item.icon} size={20} color={item.active ? '#FFFFFF' : colors.inactive} />
            <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const shadow = {
  shadowColor: '#0F2E1C',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.1,
  shadowRadius: 16,
  elevation: 4,
};

const styles: Record<string, any> = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6FBF4',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 124,
  },
  appBar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    minHeight: 54,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 16,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
    ...shadow,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 30,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 2,
  },
  heroCard: {
    borderRadius: 24,
    flexDirection: 'row',
    height: 132,
    overflow: 'hidden',
    paddingHorizontal: 18,
    paddingVertical: 16,
    ...shadow,
  },
  heroCopy: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: 10,
  },
  heroCrop: {
    color: '#DCEFD9',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  heroText: {
    color: '#EFF8EE',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 6,
    maxWidth: 220,
  },
  heroIllustration: {
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.82,
    width: 92,
  },
  heroLeaf: {
    backgroundColor: '#BFE6C0',
    borderBottomLeftRadius: 14,
    borderTopRightRadius: 14,
    height: 28,
    position: 'absolute',
    right: 18,
    top: 24,
    transform: [{ rotate: '-24deg' }],
    width: 18,
  },
  heroLeafAlt: {
    backgroundColor: '#D7F1CE',
    left: 18,
    top: 36,
    transform: [{ rotate: '24deg' }],
  },
  heroStem: {
    backgroundColor: '#C8E8BF',
    borderRadius: 8,
    height: 40,
    position: 'absolute',
    top: 40,
    width: 8,
  },
  heroPot: {
    backgroundColor: '#1B4D2D',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    bottom: 16,
    height: 24,
    opacity: 0.9,
    position: 'absolute',
    width: 44,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 12,
  },
  sectionCopy: {
    flex: 1,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 3,
  },
  countPill: {
    backgroundColor: '#EAF6EA',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  stageList: {
    gap: 16,
  },
  stageCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 104,
    paddingHorizontal: 16,
    paddingVertical: 14,
    position: 'relative',
    ...shadow,
  },
  activeCard: {
    borderColor: colors.primary,
    backgroundColor: '#F3FAF3',
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
  },
  currentBadge: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    position: 'absolute',
    right: 12,
    top: 10,
  },
  currentBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  stageIconWrap: {
    alignItems: 'center',
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    minWidth: 56,
  },
  stageCopy: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 8,
    paddingTop: 2,
  },
  stageTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0,
  },
  stageDescription: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 4,
  },
  durationText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: '#EAF6EA',
    borderRadius: 999,
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  chipText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '700',
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    width: 48,
    elevation: 5,
  },
  arrowButtonPressed: {
    transform: [{ scale: 0.97 }, { rotate: '-8deg' }],
  },
  bottomNav: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 28,
    borderWidth: 1,
    bottom: 16,
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'space-between',
    padding: 8,
    position: 'absolute',
    width: '91%',
    ...shadow,
  },
  navItem: {
    alignItems: 'center',
    borderRadius: 22,
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    minHeight: 58,
  },
  navItemActive: {
    backgroundColor: colors.primary,
  },
  navLabel: {
    color: colors.inactive,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0,
  },
  navLabelActive: {
    color: '#FFFFFF',
  },
});

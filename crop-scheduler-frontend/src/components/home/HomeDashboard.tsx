import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { memo, useCallback, useEffect } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/components/auth/AuthProvider';
import { colors } from '@/constants/colors';
import { BottomNavigation } from './BottomNavigation';
import { FeatureCard } from './FeatureCard';
import { HomeHeader } from './HomeHeader';
import { ProductCard } from './ProductCard';
import { SectionTitle } from './SectionTitle';
import { VideoCard } from './VideoCard';
import type { FeatureItem, HomeIconName, NavItem, ProductItem, VideoItem } from './types';

type HomeDashboardProps = {
  features: FeatureItem[];
  advisories: unknown[];
  videos: VideoItem[];
  products: ProductItem[];
  navItems: NavItem[];
};

const AnimatedView = Animated.createAnimatedComponent(View);

const quickActions = [
  { icon: 'bug-outline', label: 'Disease', color: '#FCE7F0', accent: '#D85B8F' },
  { icon: 'flask-outline', label: 'Nutrition', color: '#E8F5E9', accent: colors.primary },
  { icon: 'calendar-month-outline', label: 'Calendar', color: '#FFF8E1', accent: '#D99900' },
  { icon: 'shopping-outline', label: 'Products', color: '#E3F2FD', accent: '#2D76B9' },
  { icon: 'weather-partly-cloudy', label: 'Weather', color: '#E0F2FE', accent: '#0284C7' },
  { icon: 'clipboard-check-outline', label: 'Tasks', color: '#F3E5F5', accent: '#8E44AD' },
] as const;

const recentActivity = [
  { icon: 'leaf', title: 'Cotton stage updated', meta: 'Boll development active' },
  { icon: 'bell-alert-outline', title: 'Whitefly advisory viewed', meta: '2 hours ago' },
] satisfies Array<{ icon: HomeIconName; title: string; meta: string }>;

export const HomeDashboard = memo(function HomeDashboard({
  features,
  videos,
  products,
  navItems,
}: HomeDashboardProps) {
  const { session } = useAuth();
  const { width } = useWindowDimensions();
  const farmerName =
    session?.user.farmer_profile?.name?.trim() ||
    [session?.user.first_name, session?.user.last_name].filter(Boolean).join(' ').trim() ||
    'Farmer';
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(18);
  const featureCardWidth = Math.min(Math.max(width * 0.84, 272), 520);

  useEffect(() => {
    opacity.value = withDelay(80, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    translateY.value = withDelay(80, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) }));
  }, [opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const goToSelectCrop = useCallback(() => {
    router.push('/select-crop');
  }, []);

  const goToLearningCenter = useCallback(() => {
    router.push('/learning-center');
  }, []);

  const renderProduct = useCallback(({ item }: { item: ProductItem }) => <ProductCard item={item} />, []);
  const renderFeature = useCallback(
    ({ item }: { item: FeatureItem }) => (
      <View style={[styles.featureCardWrap, { width: featureCardWidth }]}>
        <FeatureCard
          item={item}
          onPress={
            item.title === 'Crop Advisory'
              ? goToSelectCrop
              : item.title === 'Learning Center'
                ? goToLearningCenter
                : undefined
          }
        />
      </View>
    ),
    [featureCardWidth, goToLearningCenter, goToSelectCrop]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        style={styles.screen}>
        <AnimatedView style={animatedStyle}>
          <HomeHeader farmerName={farmerName} />

          <WeatherCard />

          <SectionTitle title="Quick Actions" />
          <View style={styles.quickGrid}>
            {quickActions.map((action) => (
              <QuickActionCard key={action.label} {...action} />
            ))}
          </View>

          <FlatList
            data={features}
            horizontal
            keyExtractor={(item) => item.title}
            renderItem={renderFeature}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featureList}
            style={styles.featureScroller}
            snapToInterval={featureCardWidth + 16}
            decelerationRate="fast"
          />

          <SectionTitle title="Learning Center" action="View all" onActionPress={goToLearningCenter} />
          <View style={styles.videoList}>
            {videos.slice(0, 3).map((video) => (
              <VideoCard key={video.id} item={video} onPress={() => router.push(`/video-player?id=${video.id}`)} />
            ))}
          </View>

          <SectionTitle title="Product Catalog" action="View all" />
          <FlatList
            data={products}
            horizontal
            keyExtractor={(item) => item.name}
            renderItem={renderProduct}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            scrollEnabled={false}
          />

          <SectionTitle title="Recent Activity" />
          <View style={styles.activityList}>
            {recentActivity.map((item) => (
              <View key={item.title} style={styles.activityCard}>
                <View style={styles.activityIcon}>
                  <MaterialCommunityIcons name={item.icon} size={20} color={colors.primary} />
                </View>
                <View style={styles.activityCopy}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activityMeta}>{item.meta}</Text>
                </View>
              </View>
            ))}
          </View>
        </AnimatedView>
      </ScrollView>

      <BottomNavigation items={navItems} />
    </SafeAreaView>
  );
});

function WeatherCard() {
  return (
    <View style={styles.weatherCard}>
      <View style={styles.weatherMain}>
        <View style={styles.weatherIcon}>
          <MaterialCommunityIcons name="weather-partly-cloudy" size={34} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.weatherTemp}>28°C</Text>
          <Text style={styles.weatherPlace}>Nagpur, Maharashtra</Text>
        </View>
      </View>
      <View style={styles.weatherStats}>
        <WeatherStat icon="water-percent" label="Humidity" value="64%" />
        <WeatherStat icon="weather-pouring" label="Rain" value="18%" />
      </View>
    </View>
  );
}

function WeatherStat({ icon, label, value }: { icon: HomeIconName; label: string; value: string }) {
  return (
    <View style={styles.weatherStat}>
      <MaterialCommunityIcons name={icon} size={18} color={colors.primary} />
      <Text style={styles.weatherStatValue}>{value}</Text>
      <Text style={styles.weatherStatLabel}>{label}</Text>
    </View>
  );
}

function QuickActionCard({
  icon,
  label,
  color,
  accent,
}: {
  icon: ProductItem['icon'];
  label: string;
  color: string;
  accent: string;
}) {
  return (
    <View style={styles.quickCard}>
      <View style={[styles.quickIcon, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon} size={24} color={accent} />
      </View>
      <Animated.Text style={styles.quickText}>{label}</Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  content: {
    paddingBottom: 118,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  weatherCard: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'space-between',
    padding: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  weatherMain: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  weatherIcon: {
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: 20,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  weatherTemp: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0,
  },
  weatherPlace: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 2,
  },
  weatherStats: {
    flexDirection: 'row',
    gap: 8,
  },
  weatherStat: {
    alignItems: 'center',
    backgroundColor: '#FAFDFA',
    borderRadius: 16,
    minWidth: 58,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  weatherStatValue: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 2,
  },
  weatherStatLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0,
    marginTop: 1,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  quickCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
    justifyContent: 'center',
    minHeight: 104,
    width: '30.9%',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 2,
  },
  quickIcon: {
    alignItems: 'center',
    borderRadius: 22,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  quickText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'center',
  },
  featureScroller: {
    marginHorizontal: -20,
    marginTop: 24,
  },
  featureList: {
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 2,
  },
  featureCardWrap: {
    flexShrink: 0,
  },
  videoList: {
    gap: 14,
  },
  horizontalList: {
    gap: 14,
    paddingBottom: 2,
    paddingRight: 20,
  },
  activityList: {
    gap: 12,
    marginTop: 12,
  },
  activityCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 14,
  },
  activityIcon: {
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: 17,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  activityCopy: {
    flex: 1,
  },
  activityTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
  },
  activityMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 3,
  },
});

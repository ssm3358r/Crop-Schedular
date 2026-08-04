import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { memo, useCallback, useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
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
import { useWeather } from '@/hooks/useWeather';
import type { WeatherData } from '@/types/weather';
import { BottomNavigation } from './BottomNavigation';
import { FeatureCard } from './FeatureCard';
import { HomeHeader } from './HomeHeader';
import { ProductCard } from './ProductCard';
import { PressScale } from './PressScale';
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
  { icon: 'virus-outline' as HomeIconName, label: 'Disease', color: '#FCE7F0', accent: '#D85B8F' },
  { icon: 'flask-outline', label: 'Nutrition', color: '#E8F5E9', accent: colors.primary },
  { icon: 'bug-outline' as HomeIconName, label: 'Pests', color: '#E3F2FD', accent: '#2D76B9' },
] as const;

const recentActivity = [
  { icon: 'leaf', title: 'Cotton stage updated', meta: 'Boll development active' },
  { icon: 'bell-alert-outline', title: 'Whitefly advisory viewed', meta: '2 hours ago' },
] satisfies { icon: HomeIconName; title: string; meta: string }[];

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
  const { weather, loading, refreshing, error, refreshWeather } = useWeather();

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

const goToProducts = useCallback(() => {
  router.push('/ProductListScreen');
}, []);

const goToPests = useCallback(() => {
  router.push('/Pests' as never);
}, []);

const goToDiseases = useCallback(() => {
  router.push('/Diseases' as never);
}, []);

const goToNutrition = useCallback(() => {
  router.push('/NutritionStagesScreen' as never);
}, []);

const goToLearningCenter = useCallback(() => {
  router.push('/learning-center');
}, []);

const renderProduct = useCallback(
  ({ item }: { item: ProductItem }) => (
    <ProductCard item={item} onPress={goToProducts} />
  ),
  [goToProducts]
);
  const renderFeature = useCallback(
    ({ item }: { item: FeatureItem }) => (
      <View style={[styles.featureCardWrap, { width: featureCardWidth }]}>
        <FeatureCard
          item={item}
          onPress={
            item.title === 'Crop Advisory'
              ? goToSelectCrop

             : item.title === 'Product Catalog'
    ? goToProducts
    : item.title === 'Learning Center'
      ? goToLearningCenter
      : undefined
          }
        />
      </View>
    ),
[
  featureCardWidth,
  goToProducts,
  goToLearningCenter,
  goToSelectCrop,
]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshWeather}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        style={styles.screen}>
        <AnimatedView style={animatedStyle}>
          <HomeHeader farmerName={farmerName} />

          <WeatherCard weather={weather} loading={loading} errorMessage={error?.message} />

          <SectionTitle title="Quick Actions" />
          <View style={styles.quickGrid}>
            {quickActions.map((action) => (
              <QuickActionCard
                key={action.label}
                {...action}
onPress={
  action.label === 'Disease'
    ? goToDiseases
    : action.label === 'Pests'
      ? goToPests
      : action.label === 'Nutrition'
        ? goToNutrition
        : undefined
}
              />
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

<SectionTitle
  title="Learning Center"
  action="View all"
  onActionPress={goToLearningCenter}
/>

<View style={styles.videoList}>
  {videos.slice(0, 3).map((video) => (
    <VideoCard
      key={video.id}
      item={video}
      onPress={() => router.push(`/video-player?id=${video.id}`)}
    />
  ))}
</View>

<SectionTitle
  title="Product Catalog"
  action="View all"
  onActionPress={goToProducts}
/>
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

function WeatherCard({
  weather,
  loading,
  errorMessage,
}: {
  weather: WeatherData;
  loading: boolean;
  errorMessage?: string;
}) {
  const statusText = useMemo(() => {
    if (weather.isOffline) {
      return `Offline Mode - Last updated ${weather.lastUpdated}`;
    }

    if (errorMessage && weather.source !== 'live') {
      return errorMessage;
    }

    return `Last updated ${weather.lastUpdated}`;
  }, [errorMessage, weather.isOffline, weather.lastUpdated, weather.source]);

  return (
    <View style={styles.weatherCard}>
      <View style={styles.weatherMain}>
        <View style={styles.weatherIcon}>
          {loading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <MaterialCommunityIcons name={weather.icon} size={34} color={colors.primary} />
          )}
        </View>
<View style={styles.weatherCopy}>
  <Text style={styles.weatherTemp}>
    {loading ? '--' : weather.temperature}
  </Text>

  <Text style={styles.weatherPlace} numberOfLines={1}>
    {weather.city}
  </Text>

  <Text style={styles.weatherStatus} numberOfLines={1}>
    {statusText}
  </Text>
</View>
      </View>
      <View style={styles.weatherStats}>
        <WeatherStat icon="water-percent" label="Humidity" value={weather.humidity} loading={loading} />
      </View>
    </View>
  );
}

function WeatherStat({
  icon,
  label,
  value,
  loading,
}: {
  icon: HomeIconName;
  label: string;
  value: string;
  loading: boolean;
}) {
  return (
    <View style={styles.weatherStat}>
      <MaterialCommunityIcons name={icon} size={18} color={colors.primary} />
      <Text style={styles.weatherStatValue}>{loading ? '--' : value}</Text>
      <Text style={styles.weatherStatLabel}>{label}</Text>
    </View>
  );
}

function QuickActionCard({
  icon,
  label,
  color,
  accent,
  onPress,
}: {
  icon: ProductItem['icon'];
  label: string;
  color: string;
  accent: string;
  onPress?: () => void;
}) {
  return (

    <PressScale
  accessibilityRole="button"
  accessibilityLabel={label}
  onPress={onPress}
  style={styles.quickCard}
>
  <View style={[styles.quickIcon, { backgroundColor: color }]}>
    <MaterialCommunityIcons name={icon} size={24} color={accent} />
  </View>
  <Animated.Text style={styles.quickText}>{label}</Animated.Text>
</PressScale>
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
    alignItems: 'center',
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
    minWidth: 0,
  },
  weatherIcon: {
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: 20,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  weatherCopy: {
    flex: 1,
    minWidth: 0,
  },
  weatherTemp: {
    color: colors.text,
    fontSize: 26,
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
  weatherStatus: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 3,
    maxWidth: '100%',
  },
  weatherStats: {
    flexDirection: 'row',
    gap: 8,
  },
  weatherStat: {
    alignItems: 'center',
    backgroundColor: '#FAFDFA',
    borderRadius: 16,
    minWidth: 82,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  weatherStatValue: {
    color: colors.text,
    fontSize: 16,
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
  quickCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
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

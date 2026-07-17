import { router, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Image, ListRenderItem, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { CropId } from '@/utils/advisory';
import { getNutritionStages, NutritionStage } from '@/utils/nutrition';
import { getNutritionImageSource } from '@/utils/nutritionImages';
import { colors } from '@/constants/colors';
import type { HomeIconName } from '@/components/home/types';

const icons = {
  back: 'chevron-left',
  nutrition: 'water-outline',
  search: 'magnify',
  arrow: 'chevron-right',
} satisfies Record<string, HomeIconName>;

const shadow = {
  shadowColor: '#0F2E1C',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.08,
  shadowRadius: 18,
  elevation: 4,
};

const cropFilters: { label: string; value: CropId }[] = [
  { label: '🌶 Chilli', value: 'chilli' },
  { label: '🌿 Cotton', value: 'cotton' },
];

function getInitialCrop(value: string | string[] | undefined): CropId {
  if (value === 'cotton') {
    return 'cotton';
  }

  return 'chilli';
}

function AppIcon({ name, size = 22, color = colors.primary }: { name: HomeIconName; size?: number; color?: string }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}

function EmptyState() {
  return (
    <View style={styles.emptyWrap}>
      <View style={styles.emptyIcon}>
        <AppIcon name={icons.nutrition} size={36} color={colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>No nutrition stage found</Text>
      <Text style={styles.emptySubtitle}>Try a different search term.</Text>
    </View>
  );
}

function NutritionListCard({ item, cropType }: { item: NutritionStage; cropType: CropId }) {
  const openDetails = () => {
    router.push({
      pathname: '/NutritionDetailScreen' as never,
      params: { cropType, stageId: item.id },
    });
  };

  return (
    <TouchableOpacity activeOpacity={0.86} style={styles.card} onPress={openDetails}>
      <Image source={getNutritionImageSource(cropType, item.id)} resizeMode="cover" style={styles.nutritionImage} />
      <View style={styles.cardCopy}>
        <Text numberOfLines={1} style={styles.nutritionName}>
          {item.title}
        </Text>
        <Text numberOfLines={1} style={styles.duration}>
          {item.duration}
        </Text>
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text numberOfLines={1} style={styles.badgeText}>
            Nutrition Advisory
          </Text>
        </View>
      </View>
      <View style={styles.arrowButton}>
        <AppIcon name={icons.arrow} size={22} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );
}

export default function NutritionStagesScreen() {
  const params = useLocalSearchParams<{ crop?: string; cropType?: string }>();
  const routeCrop = params.cropType ?? params.crop;
  const [selectedCrop, setSelectedCrop] = useState<CropId>(() => getInitialCrop(routeCrop));
  const cropName = selectedCrop === 'chilli' ? 'Chilli' : 'Cotton';
  const [query, setQuery] = useState('');
  const stages = useMemo(() => getNutritionStages(selectedCrop), [selectedCrop]);

  useEffect(() => {
    if (routeCrop === 'chilli' || routeCrop === 'cotton') {
      setSelectedCrop(routeCrop);
    }
  }, [routeCrop]);

  const filteredStages = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) {
      return stages;
    }

    return stages.filter((stage) =>
      [stage.title, stage.duration, stage.summary, ...stage.nutrients, ...stage.recommendations]
        .join(' ')
        .toLowerCase()
        .includes(search),
    );
  }, [query, stages]);

  const renderItem: ListRenderItem<NutritionStage> = useCallback(
    ({ item }) => <NutritionListCard item={item} cropType={selectedCrop} />,
    [selectedCrop],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <AppIcon name={icons.back} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.eyebrow}>{cropName} Advisory</Text>
          <Text style={styles.title}>Nutrition</Text>
          <Text style={styles.subtitle}>Browse nutrition recommendations for your selected crop.</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <View style={styles.searchWrap}>
          <AppIcon name={icons.search} size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search nutrition stages"
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
          />
        </View>

        <FlatList
          data={cropFilters}
          horizontal
          keyExtractor={(item) => item.value}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => {
            const isActive = selectedCrop === item.value;

            return (
              <Pressable
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setSelectedCrop(item.value)}>
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{item.label}</Text>
              </Pressable>
            );
          }}
        />
      </View>

      <FlatList
        data={filteredStages}
        keyExtractor={(item) => `${item.cropType}-${item.id}`}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
        renderItem={renderItem}
        contentContainerStyle={[styles.listContent, filteredStages.length === 0 && styles.emptyList]}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F8FAF5',
    flex: 1,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    width: 48,
    ...shadow,
  },
  headerCopy: {
    flex: 1,
    paddingTop: 2,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 36,
    marginTop: 2,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 21,
    marginTop: 4,
  },
  controls: {
    gap: 14,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  searchWrap: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 56,
    paddingHorizontal: 16,
    ...shadow,
  },
  searchInput: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    minWidth: 0,
  },
  filterList: {
    gap: 10,
    paddingRight: 16,
  },
  filterChip: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 38,
    paddingHorizontal: 16,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    gap: 14,
    paddingBottom: 28,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    minHeight: 112,
    padding: 18,
    ...shadow,
  },
  nutritionImage: {
    backgroundColor: colors.mint,
    borderRadius: 18,
    height: 72,
    width: 72,
  },
  cardCopy: {
    flex: 1,
    minWidth: 0,
  },
  nutritionName: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 22,
  },
  duration: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 4,
  },
  badge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.mint,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    marginTop: 10,
    maxWidth: '100%',
    minHeight: 30,
    paddingHorizontal: 10,
  },
  badgeDot: {
    backgroundColor: colors.success,
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  badgeText: {
    color: colors.primary,
    flexShrink: 1,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyWrap: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyIcon: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 36,
    borderWidth: 1,
    height: 72,
    justifyContent: 'center',
    width: 72,
    ...shadow,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 28,
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 22,
    marginTop: 6,
    textAlign: 'center',
  },
});

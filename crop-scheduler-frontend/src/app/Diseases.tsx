import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { memo, useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/constants/colors';
import { getImageSource } from '@/constants/getImageSource';
import type { HomeIconName } from '@/components/home/types';
import {
  getDiseaseCatalog,
  type CropId,
  type DiseaseCatalogItem,
  type DiseaseFilter,
} from '@/utils/advisory';

type CropFilter = CropId | 'all';
type CategoryFilter = 'All' | DiseaseFilter;
type FilterValue = '🌶 Chilli' | '🌿 Cotton' | CategoryFilter;

const cropFilterValues: Record<Exclude<CropFilter, 'all'>, FilterValue> = {
  chilli: '🌶 Chilli',
  cotton: '🌿 Cotton',
};

const filters: FilterValue[] = [
  cropFilterValues.chilli,
  cropFilterValues.cotton,
  'All',
  'Fungal',
  'Bacterial',
  'Viral',
  'Physiological',
];

const icons = {
  back: 'chevron-left',
  empty: 'virus-outline',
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

function AppIcon({ name, size = 22, color = colors.primary }: { name: HomeIconName; size?: number; color?: string }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
}

function EmptyState() {
  return (
    <View style={styles.emptyWrap}>
      <View style={styles.emptyIcon}>
        <AppIcon name={icons.empty} size={36} color={colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>No diseases found</Text>
      <Text style={styles.emptySubtitle}>Try another search or category filter.</Text>
    </View>
  );
}

const DiseaseCard = memo(function DiseaseCard({ item }: { item: DiseaseCatalogItem }) {
  const openDetails = () => {
    router.push({
      pathname: '/AdvisoryDetailScreen',
      params: { diseaseId: item.id, crop: item.advisory.crop, item: JSON.stringify(item.advisory) },
    });
  };

  return (
    <TouchableOpacity activeOpacity={0.86} style={styles.card} onPress={openDetails}>
      <Image
        source={getImageSource(item.imageKey)}
        contentFit="cover"
        transition={120}
        recyclingKey={`${item.advisory.crop}-${item.id}`}
        style={styles.diseaseImage}
      />
      <View style={styles.cardCopy}>
        <Text numberOfLines={1} style={styles.diseaseName}>
          {item.name}
        </Text>
        <Text numberOfLines={1} style={styles.scientificName}>
          {item.scientificName ?? item.badgeLabel}
        </Text>
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text numberOfLines={1} style={styles.badgeText}>
            {item.badgeLabel}
          </Text>
        </View>
      </View>
      <View style={styles.arrowButton}>
        <AppIcon name={icons.arrow} size={22} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );
});

export default function DiseasesScreen() {
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState<CropFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');

  const catalog = useMemo(() => {
    if (cropFilter === 'chilli' || cropFilter === 'cotton') {
      return getDiseaseCatalog(cropFilter);
    }

    return [...getDiseaseCatalog('chilli'), ...getDiseaseCatalog('cotton')];
  }, [cropFilter]);
  const filteredCatalog = useMemo(() => {
    const query = search.trim().toLowerCase();

    return catalog.filter((item) => {
      const matchesFilter = categoryFilter === 'All' || item.filters.includes(categoryFilter);
      const matchesSearch =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        (item.scientificName?.toLowerCase().includes(query) ?? false);

      return matchesFilter && matchesSearch;
    });
  }, [catalog, categoryFilter, search]);

  const activeCropName = cropFilter === 'chilli' ? 'Chilli' : cropFilter === 'cotton' ? 'Cotton' : 'All Crops';

  const selectFilter = useCallback((filter: FilterValue) => {
    if (filter === cropFilterValues.chilli) {
      setCropFilter('chilli');
      setCategoryFilter('All');
      return;
    }

    if (filter === cropFilterValues.cotton) {
      setCropFilter('cotton');
      setCategoryFilter('All');
      return;
    }

    if (filter === 'All') {
      setCropFilter('all');
      setCategoryFilter('All');
      return;
    }

    setCategoryFilter(filter as DiseaseFilter);
  }, []);

  const isFilterActive = useCallback(
    (filter: FilterValue) => {
      if (filter === cropFilterValues.chilli) {
        return cropFilter === 'chilli';
      }

      if (filter === cropFilterValues.cotton) {
        return cropFilter === 'cotton';
      }

      if (filter === 'All') {
        return cropFilter === 'all' && categoryFilter === 'All';
      }

      return categoryFilter === filter;
    },
    [categoryFilter, cropFilter],
  );

  const renderItem: ListRenderItem<DiseaseCatalogItem> = useCallback(
    ({ item }) => <DiseaseCard item={item} />,
    [],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <AppIcon name={icons.back} color={colors.text} />
        </Pressable>
        <View style={styles.headerCopy}>
          <Text style={styles.eyebrow}>{activeCropName} Catalog</Text>
          <Text style={styles.title}>Diseases</Text>
          <Text style={styles.subtitle}>Browse all diseases affecting your selected crop.</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <View style={styles.searchBox}>
          <AppIcon name={icons.search} size={21} color={colors.muted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search diseases"
            placeholderTextColor="#8C9A90"
            autoCorrect={false}
            style={styles.searchInput}
          />
        </View>

        <FlatList
          data={filters}
          horizontal
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => {
            const isActive = isFilterActive(item);

            return (
              <Pressable
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => selectFilter(item)}>
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{item}</Text>
              </Pressable>
            );
          }}
        />
      </View>

      <FlatList
        data={filteredCatalog}
        keyExtractor={(item) => `${item.advisory.crop}-${item.id}`}
        renderItem={renderItem}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.listContent, filteredCatalog.length === 0 && styles.emptyList]}
        ListEmptyComponent={<EmptyState />}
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
  searchBox: {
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
  diseaseImage: {
    backgroundColor: colors.mint,
    borderRadius: 18,
    height: 72,
    width: 72,
  },
  cardCopy: {
    flex: 1,
    minWidth: 0,
  },
  diseaseName: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 22,
  },
  scientificName: {
    color: colors.muted,
    fontSize: 14,
    fontStyle: 'italic',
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

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';
import type { ProductItem } from './types';

type ProductCardProps = {
  item: ProductItem;
};

export const ProductCard = memo(function ProductCard({ item }: ProductCardProps) {
  return (
    <PressScale accessibilityRole="button" accessibilityLabel={item.name} style={styles.card}>
      <View style={[styles.productImage, { backgroundColor: item.color }]}>
        <View style={styles.bottle}>
          <View style={styles.bottleCap} />
          <View style={styles.bottleLabel}>
            <MaterialCommunityIcons name={item.icon} size={20} color={colors.primary} />
          </View>
        </View>
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.detailsButton}>
        <Text style={styles.detailsText}>View Details</Text>
        <MaterialCommunityIcons name="arrow-right" size={16} color="#FFFFFF" />
      </View>
    </PressScale>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    width: 204,
    elevation: 3,
  },
  productImage: {
    alignItems: 'center',
    borderRadius: 20,
    height: 112,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bottle: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#DDE9DF',
    borderRadius: 16,
    borderWidth: 1,
    height: 72,
    justifyContent: 'flex-end',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    width: 48,
  },
  bottleCap: {
    backgroundColor: colors.primary,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    height: 11,
    position: 'absolute',
    top: -8,
    width: 24,
  },
  bottleLabel: {
    alignItems: 'center',
    backgroundColor: '#EEF7EF',
    borderRadius: 12,
    height: 34,
    justifyContent: 'center',
    marginBottom: 12,
    width: 34,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0,
    marginTop: 12,
    textTransform: 'uppercase',
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 21,
    marginTop: 5,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 6,
    minHeight: 36,
  },
  detailsButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: 16,
    flexDirection: 'row',
    gap: 7,
    marginTop: 12,
    minHeight: 38,
    paddingHorizontal: 13,
  },
  detailsText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
});

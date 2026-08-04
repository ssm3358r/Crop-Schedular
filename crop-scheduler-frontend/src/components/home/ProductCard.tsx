import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Package } from 'lucide-react-native';
import { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';
import type { ProductItem } from './types';

type ProductCardProps = {
  item: ProductItem;
  onPress?: () => void;
};

const hasValidImage = (image?: any) => {
  if (!image) {
    return false;
  }
  if (typeof image === "number" || (typeof image === "object" && image !== null)) {
    return true;
  }
  if (typeof image === "string") {
    const trimmed = image.trim();
    return trimmed.length > 0 && /^(https?:\/\/|data:image\/)/i.test(trimmed);
  }
  return false;
};

export const ProductCard = memo(function ProductCard({ item, onPress }: ProductCardProps) {
  const showImage = hasValidImage(item.image);
  const productDetails = item.activeIngredient || item.description;

  const imageSource = typeof item.image === "string" ? { uri: item.image } : item.image;

  return (
    <PressScale accessibilityRole="button" accessibilityLabel={item.name} onPress={onPress} style={styles.card}>
      <View style={[styles.productImage, { backgroundColor: item.color }]}> 
        {showImage ? (
          <Image source={imageSource} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Package size={52} color="#2E7D32" />
            <Text style={styles.placeholderText}>No Image Available</Text>
          </View>
        )}
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{productDetails}</Text>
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
    height: 180,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: '#F5FAF4',
    borderRadius: 20,
    height: 180,
    justifyContent: 'center',
    width: '100%',
  },
  placeholderText: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 10,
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

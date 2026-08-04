import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { ArrowRight, Bug, Leaf, Package, ShieldCheck } from "lucide-react-native";

import type { Product, ProductCategory } from "@/app/data/products";

type ProductCardProps = {
  product: Product;
  onPress: (product: Product) => void;
};

const categoryMeta: Record<ProductCategory, { color: string; bg: string; Icon: typeof Bug }> = {
  Insecticide: { color: "#F97316", bg: "#FFF4EB", Icon: Bug },
  Fungicide: { color: "#2D76B9", bg: "#EEF6FF", Icon: ShieldCheck },
  Nutrition: { color: "#2E7D32", bg: "#ECFDF3", Icon: Leaf },
};

function ProductImage({ image }: { image?: any }) {
  if (image) {
    const source = typeof image === "number" || (typeof image === "object" && image !== null)
      ? image
      : { uri: image };
    return <Image source={source} resizeMode="contain" style={styles.productImage} />;
  }

  return (
    <View style={styles.placeholder}>
      <Package color="#2E7D32" size={34} strokeWidth={2.1} />
      <Text style={styles.placeholderText}>No Image Available</Text>
    </View>
  );
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const meta = categoryMeta[product.category];
  const Icon = meta.Icon;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={product.name}
      onPress={() => onPress(product)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.imagePanel}>
        <ProductImage image={product.image} />
      </View>

      <Text numberOfLines={1} style={styles.name}>
        {product.name}
      </Text>
      <Text numberOfLines={2} style={styles.ingredient}>
        {product.activeIngredient}
      </Text>

      <View style={styles.footer}>
        <View style={[styles.badge, { backgroundColor: meta.bg }]}>
          <Icon color={meta.color} size={12} strokeWidth={2.4} />
          <Text style={[styles.badgeText, { color: meta.color }]}>{product.category}</Text>
        </View>
        <View style={styles.arrowButton}>
          <ArrowRight color="#2E7D32" size={17} strokeWidth={2.7} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    flex: 1,
    minHeight: 286,
    overflow: "hidden",
    padding: 16,
    shadowColor: "#153B24",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  cardPressed: {
    elevation: 4,
    shadowOpacity: 0.1,
    transform: [{ scale: 0.98 }],
  },
  imagePanel: {
    alignItems: "center",
    backgroundColor: "#F7FBF6",
    borderRadius: 18,
    height: 176,
    justifyContent: "center",
    overflow: "hidden",
  },
  productImage: {
    height: "88%",
    width: "92%",
  },
  placeholder: {
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },
  placeholderText: {
    color: "#2E7D32",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0,
  },
  name: {
    color: "#1F2937",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0,
    lineHeight: 23,
    marginTop: 14,
  },
  ingredient: {
    color: "#6B7280",
    fontSize: 13,
    fontWeight: "400",
    letterSpacing: 0,
    lineHeight: 18,
    marginTop: 6,
    minHeight: 36,
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  badge: {
    alignItems: "center",
    borderRadius: 12,
    flexDirection: "row",
    gap: 5,
    height: 24,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0,
  },
  arrowButton: {
    alignItems: "center",
    backgroundColor: "#F2F8F2",
    borderRadius: 17,
    height: 34,
    justifyContent: "center",
    width: 34,
  },
});

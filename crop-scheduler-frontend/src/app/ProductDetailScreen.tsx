import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Package } from "lucide-react-native";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { Product } from "@/app/data/products";

function readProductParam(value: string | string[] | undefined): Product | null {
  const rawValue = Array.isArray(value) ? value[0] : value;

  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as Product;
  } catch {
    return null;
  }
}

function ProductImage({ image }: { image?: any }) {
  if (image) {
    let source = image;
    if (typeof image === "string") {
      if (/^\d+$/.test(image)) {
        source = parseInt(image, 10);
      } else {
        source = { uri: image };
      }
    }
    return <Image source={source} resizeMode="contain" style={styles.productImage} />;
  }

  return (
    <View style={styles.placeholder}>
      <Package color="#2E7D32" size={46} strokeWidth={2.1} />
      <Text style={styles.placeholderText}>No Image Available</Text>
    </View>
  );
}

export default function ProductDetailScreen() {
  const params = useLocalSearchParams<{ product?: string }>();
  const product = readProductParam(params.product);

  if (!product) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.missingWrap}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft color="#1B4332" size={22} strokeWidth={2.5} />
          </Pressable>
          <Text style={styles.title}>Product not found</Text>
          <Text style={styles.bodyText}>Please go back and select a product again.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color="#1B4332" size={22} strokeWidth={2.5} />
        </Pressable>

        <View style={styles.imagePanel}>
          <ProductImage image={product.image} />
        </View>

        <View style={styles.card}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.ingredient}>{product.activeIngredient}</Text>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Suitable Crops</Text>
            <Text style={styles.bodyText}>{product.crops.join(" / ")}</Text>
          </View>

          <View style={styles.infoBlock}>
            <Text style={styles.infoLabel}>Pack Sizes</Text>
            <Text style={styles.bodyText}>{product.packSizes.join(", ")}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#F7FAF6",
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 34,
  },
  missingWrap: {
    flex: 1,
    padding: 18,
  },
  backButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    height: 48,
    justifyContent: "center",
    marginBottom: 16,
    width: 48,
  },
  imagePanel: {
    alignItems: "center",
    backgroundColor: "#F7FBF6",
    borderRadius: 24,
    height: 260,
    justifyContent: "center",
    overflow: "hidden",
  },
  productImage: {
    height: "88%",
    width: "88%",
  },
  placeholder: {
    alignItems: "center",
    gap: 10,
    justifyContent: "center",
  },
  placeholderText: {
    color: "#2E7D32",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    marginTop: 18,
    padding: 18,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#ECFDF3",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  categoryText: {
    color: "#2E7D32",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0,
  },
  title: {
    color: "#1B4332",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 34,
    marginTop: 14,
  },
  ingredient: {
    color: "#5F6F65",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0,
    lineHeight: 22,
    marginTop: 8,
  },
  infoBlock: {
    marginTop: 18,
  },
  infoLabel: {
    color: "#1B4332",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0,
    marginBottom: 5,
  },
  bodyText: {
    color: "#5F6F65",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0,
    lineHeight: 22,
  },
});

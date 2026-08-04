import { router } from "expo-router";
import { Package, Search } from "lucide-react-native";
import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProductCard } from "@/components/products/ProductCard";
import { categories, products, type Product } from "@/app/data/products";

type CategoryFilter = (typeof categories)[number];

export default function ProductListScreen() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        searchTerm.length === 0 ||
        product.name.toLowerCase().includes(searchTerm) ||
        product.activeIngredient.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    });
  }, [query, selectedCategory]);

  const openProduct = (product: Product) => {
    router.push({
      pathname: "/ProductDetailScreen",
      params: { product: JSON.stringify(product) },
    });
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerIcon}>
            <Package color="#FFFFFF" size={25} strokeWidth={2.4} />
          </View>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>FPS Products</Text>
            <Text style={styles.subtitle}>Choose the right product for your crop</Text>
          </View>
        </View>

        <View style={styles.searchWrap}>
          <Search color="#5F6F65" size={18} strokeWidth={2.3} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search FPS products"
            placeholderTextColor="#5F6F65"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.chips}>
          {categories.map((category) => (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={({ pressed }) => [
                styles.chip,
                selectedCategory === category && styles.chipSelected,
                pressed && styles.chipPressed,
              ]}>
              <Text style={[styles.chipText, selectedCategory === category && styles.chipTextSelected]}>
                {category}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <ProductCard product={item} onPress={openProduct} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>No Products Found</Text>
            <Text style={styles.emptySubtitle}>Try another product name or category.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#F7FAF6",
    flex: 1,
  },
  header: {
    backgroundColor: "#F7FAF6",
    paddingBottom: 14,
    paddingHorizontal: 18,
    paddingTop: 14,
  },
  headerTop: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  headerIcon: {
    alignItems: "center",
    backgroundColor: "#2E7D32",
    borderRadius: 18,
    height: 52,
    justifyContent: "center",
    width: 52,
  },
  headerCopy: {
    flex: 1,
  },
  title: {
    color: "#1B4332",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 34,
  },
  subtitle: {
    color: "#5F6F65",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0,
    lineHeight: 21,
    marginTop: 3,
  },
  searchWrap: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E8ECE8",
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    minHeight: 54,
    paddingHorizontal: 16,
  },
  searchInput: {
    color: "#1B4332",
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0,
    minHeight: 48,
    padding: 0,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 14,
  },
  chip: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E8ECE8",
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  chipSelected: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
  },
  chipPressed: {
    opacity: 0.86,
  },
  chipText: {
    color: "#1B4332",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 0,
  },
  chipTextSelected: {
    color: "#FFFFFF",
  },
  listContent: {
    gap: 18,
    paddingBottom: 34,
    paddingHorizontal: 14,
    paddingTop: 18,
  },
  columnWrapper: {
    gap: 14,
  },
  emptyWrap: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 80,
  },
  emptyTitle: {
    color: "#1B4332",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 0,
    textAlign: "center",
  },
  emptySubtitle: {
    color: "#5F6F65",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0,
    marginTop: 6,
    textAlign: "center",
  },
});

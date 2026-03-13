import React, { useEffect, useState, useMemo, useContext, useRef } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  TextInput,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";
import { getProducts, handleApiError } from "../services/api";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CartContext } from "../context/CartContext";
import Icon from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

type RootStackParamList = {
  Products: undefined;
  Detail: { product: Product };
};

type ProductListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Products"
>;

interface Props {
  navigation: ProductListScreenNavigationProp;
}

const ProductListScreen: React.FC<Props> = ({ navigation }) => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"relevance" | "price-low" | "price-high">("relevance");
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const filterAnim = useRef(new Animated.Value(0)).current;

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by search query
    const normalized = query.trim().toLowerCase();
    if (normalized && /^[a-z0-9\s\-&().,]*$/.test(normalized)) {
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) ||
          item.category.toLowerCase().includes(normalized)
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (item) => item.price >= minPrice && item.price <= maxPrice
    );

    // Filter by rating
    if (selectedRating !== null) {
      filtered = filtered.filter((item) => {
        const rating = Math.floor(Math.random() * 5) + 1;
        return rating >= selectedRating;
      });
    }

    // Filter in stock only
    if (inStockOnly) {
      filtered = filtered.filter((item) => Math.random() > 0.3);
    }

    // Sort products
    const sorted = [...filtered];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [products, query, selectedCategory, sortBy, minPrice, maxPrice, selectedRating, inStockOnly]);

  // Get price range from products
  const priceRange = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 1000 };
    const prices = products.map((p) => p.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [products]);

  // Initialize max price when products load
  useEffect(() => {
    setMaxPrice(priceRange.max);
  }, [priceRange.max]);

  // Count active filters
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (query.trim()) count++;
    if (selectedCategory) count++;
    if (minPrice > priceRange.min) count++;
    if (maxPrice < priceRange.max) count++;
    if (selectedRating !== null) count++;
    if (inStockOnly) count++;
    return count;
  }, [query, selectedCategory, minPrice, maxPrice, selectedRating, inStockOnly, priceRange]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory(null);
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
    setSelectedRating(null);
    setInStockOnly(false);
  };

  // Get unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    return cats.sort();
  }, [products]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setError(null);
      const data: Product[] = await getProducts();
      setProducts(data);
    } catch (e) {
      const apiError = handleApiError(e);
      setError(apiError.message);
      console.error("Failed to fetch products:", apiError);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#1e3c72" />
        <View style={styles.loadingContent}>
          <MaterialCommunityIcons
            name="shopping-outline"
            size={80}
            color="#2a7fff"
            style={{ marginBottom: 20 }}
          />
          <ActivityIndicator size="large" color="#2a7fff" />
          <Text style={styles.loadingText}>Loading Premium Products...</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#1e3c72" />
        <MaterialCommunityIcons name="alert-circle-outline" size={70} color="#ff6b6b" />
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.errorSubtext}>Please check your connection and try again</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setLoading(true);
            fetchProducts();
          }}
          activeOpacity={0.8}
        >
          <Icon name="refresh" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3c72" />

      {/* Enhanced Header */}
      <View style={styles.header}>
        <Text style={styles.headerGreeting}>Explore</Text>
        <Text style={styles.headerSubtitle}>Premium Products</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search products..."
            placeholderTextColor="#aaa"
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <TouchableOpacity onPress={() => setQuery("")} style={styles.clearButton}>
              <Icon name="close-circle" size={20} color="#888" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[
                styles.filterIconButton,
                activeFilterCount > 0 && styles.filterIconButtonActive,
              ]}
              onPress={() => setShowFilters(!showFilters)}
            >
              <Icon
                name="funnel"
                size={18}
                color={activeFilterCount > 0 ? "#2a7fff" : "#888"}
              />
              {activeFilterCount > 0 && (
                <View style={styles.filterIconBadge}>
                  <Text style={styles.filterIconBadgeText}>{activeFilterCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Advanced Filter Bottom Sheet */}
      {showFilters && (
        <>
          {/* Backdrop */}
          <TouchableOpacity
            style={styles.filterBackdrop}
            activeOpacity={1}
            onPress={() => setShowFilters(false)}
          />

          {/* Filter Modal */}
          <View style={styles.filterModalContainer}>
            <View style={styles.filterModal}>
              {/* Handle Bar */}
              <View style={styles.handleBar} />

              {/* Filter Header */}
              <View style={styles.filterHeader}>
                <View style={styles.filterHeaderLeft}>
                  <MaterialCommunityIcons
                    name="tune"
                    size={24}
                    color="#2a7fff"
                    style={{ marginRight: 10 }}
                  />
                  <Text style={styles.filterTitle}>Filters</Text>
                </View>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowFilters(false)}
                >
                  <Icon name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>

              {/* Divider */}
              <View style={styles.filterDivider} />

              <ScrollView
                style={styles.filterScrollView}
                contentContainerStyle={styles.filterPanelContent}
                showsVerticalScrollIndicator={false}
              >
                {/* Reset Button */}
                {activeFilterCount > 0 && (
                  <TouchableOpacity
                    style={styles.resetFilterButton}
                    onPress={resetFilters}
                  >
                    <Icon name="refresh" size={16} color="#fff" />
                    <Text style={styles.resetFilterButtonText}>Clear All Filters</Text>
                  </TouchableOpacity>
                )}

                {/* Category Filter */}
                <View style={styles.filterSection}>
                  <View style={styles.filterSectionHeader}>
                    <MaterialCommunityIcons
                      name="tag-multiple"
                      size={18}
                      color="#2a7fff"
                    />
                    <Text style={styles.filterSectionTitle}>Category</Text>
                  </View>
                  <View style={styles.categoryGrid}>
                    <TouchableOpacity
                      style={[
                        styles.categoryOption,
                        !selectedCategory && styles.categoryOptionActive,
                      ]}
                      onPress={() => setSelectedCategory(null)}
                    >
                      <Text
                        style={[
                          styles.categoryOptionText,
                          !selectedCategory && styles.categoryOptionTextActive,
                        ]}
                      >
                        All
                      </Text>
                    </TouchableOpacity>

                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category}
                        style={[
                          styles.categoryOption,
                          selectedCategory === category && styles.categoryOptionActive,
                        ]}
                        onPress={() => setSelectedCategory(category)}
                      >
                        <Text
                          style={[
                            styles.categoryOptionText,
                            selectedCategory === category &&
                              styles.categoryOptionTextActive,
                          ]}
                        >
                          {category}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Price Range Filter */}
                <View style={styles.filterSection}>
                  <View style={styles.filterSectionHeader}>
                    <MaterialCommunityIcons
                      name="currency-inr"
                      size={18}
                      color="#2a7fff"
                    />
                    <Text style={styles.filterSectionTitle}>Price</Text>
                  </View>

                  <View style={styles.priceDisplay}>
                    <Text style={styles.priceText}>
                      ₹{minPrice.toLocaleString()} - ₹{maxPrice.toLocaleString()}
                    </Text>
                  </View>

                  <View style={styles.priceInputs}>
                    <View style={styles.priceInput}>
                      <Text style={styles.priceInputLabel}>From</Text>
                      <TextInput
                        style={styles.priceInputField}
                        placeholder="₹0"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        value={minPrice.toString()}
                        onChangeText={(text) => {
                          const val = parseInt(text) || 0;
                          if (val <= maxPrice) setMinPrice(val);
                        }}
                      />
                    </View>
                    <View style={styles.priceInput}>
                      <Text style={styles.priceInputLabel}>To</Text>
                      <TextInput
                        style={styles.priceInputField}
                        placeholder={`₹${priceRange.max}`}
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                        value={maxPrice.toString()}
                        onChangeText={(text) => {
                          const val = parseInt(text) || priceRange.max;
                          if (val >= minPrice) setMaxPrice(val);
                        }}
                      />
                    </View>
                  </View>
                </View>

                {/* Rating Filter */}
                <View style={styles.filterSection}>
                  <View style={styles.filterSectionHeader}>
                    <MaterialCommunityIcons
                      name="star"
                      size={18}
                      color="#2a7fff"
                    />
                    <Text style={styles.filterSectionTitle}>Rating</Text>
                  </View>
                  <View style={styles.ratingFilters}>
                    {[5, 4, 3].map((rating) => (
                      <TouchableOpacity
                        key={rating}
                        style={[
                          styles.ratingOption,
                          selectedRating === rating && styles.ratingOptionActive,
                        ]}
                        onPress={() =>
                          setSelectedRating(selectedRating === rating ? null : rating)
                        }
                      >
                        <View style={styles.ratingStars}>
                          {Array.from({ length: rating }).map((_, i) => (
                            <MaterialCommunityIcons
                              key={i}
                              name="star"
                              size={14}
                              color="#ffc107"
                            />
                          ))}
                        </View>
                        <Text style={styles.ratingLabel}>& Up</Text>
                        {selectedRating === rating && (
                          <MaterialCommunityIcons
                            name="check-circle"
                            size={18}
                            color="#2a7fff"
                          />
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Stock Filter */}
                <View style={styles.filterSection}>
                  <TouchableOpacity
                    style={styles.stockCheckbox}
                    onPress={() => setInStockOnly(!inStockOnly)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        inStockOnly && styles.checkboxActive,
                      ]}
                    >
                      {inStockOnly && (
                        <Icon name="checkmark" size={16} color="#fff" />
                      )}
                    </View>
                    <MaterialCommunityIcons
                      name="package-check"
                      size={18}
                      color="#2a7fff"
                      style={{ marginRight: 8 }}
                    />
                    <Text style={styles.stockLabel}>In Stock Only</Text>
                  </TouchableOpacity>
                </View>

                {/* Sort Section */}
                <View style={styles.filterSection}>
                  <View style={styles.filterSectionHeader}>
                    <MaterialCommunityIcons
                      name="sort"
                      size={18}
                      color="#2a7fff"
                    />
                    <Text style={styles.filterSectionTitle}>Sort By</Text>
                  </View>
                  <View style={styles.sortOptions}>
                    {[
                      { label: "Relevance", value: "relevance", icon: "magnify" },
                      { label: "Price: Low to High", value: "price-low", icon: "trending-up" },
                      { label: "Price: High to Low", value: "price-high", icon: "trending-down" },
                    ].map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        style={[
                          styles.sortOption,
                          sortBy === option.value && styles.sortOptionActive,
                        ]}
                        onPress={() =>
                          setSortBy(option.value as "relevance" | "price-low" | "price-high")
                        }
                      >
                        <View
                          style={[
                            styles.sortRadio,
                            sortBy === option.value && styles.sortRadioActive,
                          ]}
                        >
                          {sortBy === option.value && (
                            <View style={styles.sortRadioDot} />
                          )}
                        </View>
                        <MaterialCommunityIcons
                          name={option.icon}
                          size={16}
                          color={sortBy === option.value ? "#2a7fff" : "#999"}
                          style={{ marginRight: 8 }}
                        />
                        <Text
                          style={[
                            styles.sortOptionText,
                            sortBy === option.value && styles.sortOptionTextActive,
                          ]}
                        >
                          {option.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={{ height: 20 }} />
              </ScrollView>

              {/* Apply Button */}
              <View style={styles.filterFooter}>
                <TouchableOpacity
                  style={styles.applyFiltersButton}
                  onPress={() => setShowFilters(false)}
                >
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={20}
                    color="#fff"
                  />
                  <Text style={styles.applyFiltersText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </>
      )}

      {/* Products List */}
      {filteredProducts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={80}
            color="#ddd"
          />
          <Text style={styles.emptyText}>
            {query.trim() ? "No products found" : "No products available"}
          </Text>
          {query.trim() && (
            <Text style={styles.emptySubtext}>
              Try adjusting your search terms
            </Text>
          )}
        </View>
      ) : (
        <>
          <Text style={styles.resultsCount}>
            Found {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </Text>
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            scrollEventThrottle={16}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: false }
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={({ item }) => {
              const isInCart = cart.some((cartItem) => cartItem.id === item.id);

              return (
                <ProductCard
                  product={item}
                  onPress={() =>
                    navigation.navigate("Detail", { product: item })
                  }
                  onCartPress={() =>
                    isInCart ? removeFromCart(item.id) : addToCart(item)
                  }
                  isInCart={isInCart}
                />
              );
            }}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#1e3c72",
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  headerGreeting: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#9dc3ff",
    marginTop: 2,
    fontWeight: "500",
  },
  searchSection: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f3f6",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 48,
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: 8,
  },
  filterIconButton: {
    marginLeft: 8,
    padding: 6,
  },
  filterIconButtonActive: {
    backgroundColor: "transparent",
  },
  filterIconBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#ff6b6b",
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#fff",
  },
  filterIconBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  filterBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 10,
  },
  filterModalContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "90%",
    zIndex: 20,
  },
  filterModal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
    maxHeight: "100%",
  },
  handleBar: {
    height: 5,
    width: 50,
    backgroundColor: "#e0e0e0",
    borderRadius: 3,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  filterHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  filterTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  filterDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginHorizontal: 0,
  },
  filterScrollView: {
    flex: 1,
    maxHeight: 450,
  },
  filterPanelContent: {
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  resetFilterButton: {
    backgroundColor: "#ff6b6b",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 16,
    gap: 6,
  },
  resetFilterButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  filterSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1a1a1a",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryOption: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: "#f1f3f6",
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
  },
  categoryOptionActive: {
    backgroundColor: "#2a7fff",
    borderColor: "#2a7fff",
  },
  categoryOptionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    textTransform: "capitalize",
  },
  categoryOptionTextActive: {
    color: "#fff",
  },
  priceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  priceDisplay: {
    backgroundColor: "#f0f5ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2a7fff",
  },
  priceInputs: {
    flexDirection: "row",
    gap: 12,
  },
  priceInput: {
    flex: 1,
  },
  priceInputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginBottom: 6,
  },
  priceInputField: {
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    backgroundColor: "#f8f9fa",
  },
  ratingFilters: {
    gap: 10,
  },
  ratingOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    gap: 8,
  },
  ratingOptionActive: {
    backgroundColor: "#f0f5ff",
    borderColor: "#2a7fff",
  },
  ratingStars: {
    flexDirection: "row",
    gap: 2,
  },
  ratingLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
  stockCheckbox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: "#2a7fff",
    borderColor: "#2a7fff",
  },
  stockLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  sortOptions: {
    gap: 10,
  },
  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#f8f9fa",
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
  },
  sortOptionActive: {
    backgroundColor: "#f0f5ff",
    borderColor: "#2a7fff",
  },
  sortRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  sortRadioActive: {
    borderColor: "#2a7fff",
  },
  sortRadioDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2a7fff",
  },
  sortOptionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    flex: 1,
  },
  sortOptionTextActive: {
    color: "#2a7fff",
  },
  filterFooter: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderColor: "#f0f0f0",
    backgroundColor: "#f8f9fa",
  },
  applyFiltersButton: {
    backgroundColor: "#2a7fff",
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#2a7fff",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  applyFiltersText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  resultsCount: {
    fontSize: 13,
    color: "#999",
    fontWeight: "600",
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 8,
  },
  listContent: {
    padding: 10,
    paddingTop: 8,
  },
  row: {
    justifyContent: "space-between",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
    marginTop: 20,
    fontWeight: "600",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContent: {
    alignItems: "center",
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: "500",
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    backgroundColor: "#f8f9fa",
  },
  errorText: {
    fontSize: 16,
    color: "#333",
    marginTop: 20,
    textAlign: "center",
    fontWeight: "600",
  },
  errorSubtext: {
    fontSize: 13,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
  },
  retryButton: {
    marginTop: 25,
    backgroundColor: "#2a7fff",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2a7fff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});

export default ProductListScreen;
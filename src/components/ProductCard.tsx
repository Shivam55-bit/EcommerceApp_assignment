import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Product } from "../types";

interface Props {
  product: Product;
  onPress: () => void;
  onCartPress?: () => void;
  isInCart?: boolean;
}

const ProductCard: React.FC<Props> = ({ product, onPress, onCartPress, isInCart }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getDiscountPercentage = () => {
    // Mock discount calculation based on price
    if (product.price > 500) return -15;
    if (product.price > 300) return -10;
    return -5;
  };

  const discountPercentage = getDiscountPercentage();

  return (
    <Animated.View
      style={[
        styles.card,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={{ flex: 1 }}
      >
        {/* Image Container with Discount Badge */}
        <View style={styles.imageContainer}>
          {!imageLoaded && (
            <View style={styles.imageSkeleton}>
              <MaterialCommunityIcons
                name="image-area"
                size={40}
                color="#e0e0e0"
              />
            </View>
          )}
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Discount Badge */}
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountPercentage}%</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Category Badge */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryLabel}>{product.category}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>

          {/* Rating Placeholder */}
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {[0, 1, 2, 3, 4].map((i) => (
                <MaterialCommunityIcons
                  key={i}
                  name={i < 4 ? "star" : "star-outline"}
                  size={12}
                  color="#ffc107"
                  style={{ marginRight: 2 }}
                />
              ))}
            </View>
            <Text style={styles.reviewCount}>(24)</Text>
          </View>

          {/* Price Section */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{Math.floor(product.price * 0.85)}</Text>
            <Text style={styles.originalPrice}>₹{product.price}</Text>
          </View>

          {/* Add to Cart Button */}
          <TouchableOpacity
            style={[
              styles.addToCartButton,
              isInCart && styles.addToCartButtonActive,
            ]}
            onPress={onCartPress}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons
              name={isInCart ? "cart-remove" : "cart-plus"}
              size={18}
              color="#fff"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.addToCartText}>
              {isInCart ? "Remove" : "Add"}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    flex: 1,
    maxWidth: "48%",
    marginHorizontal: "1%",
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#f5f5f5",
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    position: "relative",
    overflow: "hidden",
  },
  imageSkeleton: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
  },
  image: {
    flex: 1,
    resizeMode: "contain",
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#ff6b6b",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: "#ff6b6b",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  discountText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 13,
    letterSpacing: 0.5,
  },
  content: {
    padding: 14,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#f0f2f5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2a7fff",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
    lineHeight: 18,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  stars: {
    flexDirection: "row",
    marginRight: 6,
  },
  reviewCount: {
    fontSize: 11,
    color: "#999",
    fontWeight: "500",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ff6b6b",
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600",
    textDecorationLine: "line-through",
  },
  addToCartButton: {
    backgroundColor: "#2a7fff",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    shadowColor: "#2a7fff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  addToCartButtonActive: {
    backgroundColor: "#ff6b6b",
    shadowColor: "#ff6b6b",
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.3,
  },
});
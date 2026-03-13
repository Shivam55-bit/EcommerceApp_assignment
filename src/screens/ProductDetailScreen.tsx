import React, { useContext } from "react";
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import { CartContext } from "../context/CartContext";
import { Product } from "../types";
import { RouteProp } from "@react-navigation/native";

type RootStackParamList = {
  Products: undefined;
  Detail: { product: Product };
};

type ProductDetailScreenRouteProp = RouteProp<RootStackParamList, "Detail">;

interface Props {
  route: ProductDetailScreenRouteProp;
}

const ProductDetailScreen: React.FC<Props> = ({ route }) => {
  const { product } = route.params;
  const { cart, addToCart, removeFromCart } = useContext(CartContext);
  const navigation = useNavigation();
  const isInCart = cart.some((item) => item.id === product.id);

  return (
    <View style={styles.container}>
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.spacer} />
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={styles.details}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>₹ {product.price}</Text>
          <Text style={styles.rating}>
            Rating: {product.rating.rate} ({product.rating.count} reviews)
          </Text>
          <Text style={styles.description}>{product.description}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              isInCart ? removeFromCart(product.id) : addToCart(product)
            }
          >
            <Text style={styles.buttonText}>
              {isInCart ? "Remove From Cart" : "Add To Cart"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  customHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#000080",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    fontSize: 16,
    color: "#fff",
    marginLeft: 5,
    fontWeight: "500",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  spacer: {
    width: 40,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: "#fff",
    paddingTop: 60, // to account for the custom header
  },
  image: {
    height: 300,
    resizeMode: "contain",
    backgroundColor: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "#000080",
  },
  details: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 10,
    color: "#000080",
  },
  price: { 
    fontSize: 20, 
    color: "#ffd700", 
    fontWeight: "600", 
    marginBottom: 10 
  },
  rating: { 
    fontSize: 14, 
    color: "#666", 
    marginBottom: 15,
    fontStyle: "italic",
  },
  description: { 
    fontSize: 16, 
    lineHeight: 24, 
    marginBottom: 20,
    color: "#333",
  },
  button: {
    backgroundColor: "#dc143c",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "bold" 
  },
});
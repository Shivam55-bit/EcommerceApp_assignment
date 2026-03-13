import React, { useContext, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Image, Modal } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { CartContext } from "../context/CartContext";

const CartScreen: React.FC = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Empty Cart", "Please add items before checkout.");
      return;
    }
    setShowConfirmation(true);
  };

  const confirmOrder = () => {
    setShowConfirmation(false);
    Alert.alert(
      "Order Confirmed! ✓",
      `Successfully placed order for ${itemCount} item(s) totaling ₹${total.toFixed(2)}.\n\nThank you for shopping!`,
      [
        { text: "OK", style: "default" }
      ]
    );
  };

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={60} color="#ccc" />
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Text style={styles.emptySubtext}>Add some products to get started!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.customHeader}>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <Text style={styles.itemBadge}>{itemCount}</Text>
      </View>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.itemHeader}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>Unit Price: ₹ {item.price}</Text>
                <Text style={styles.quantity}>Qty: {item.quantity}</Text>
              </View>
            </View>
            <Text style={styles.lineTotal}>
              Line Total: ₹ {(item.price * item.quantity).toFixed(2)}
            </Text>
            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.button, styles.decreaseButton]}
                onPress={() => decreaseQty(item.id)}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.increaseButton]}
                onPress={() => increaseQty(item.id)}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.removeButton]}
                onPress={() => removeFromCart(item.id)}
              >
                <Ionicons name="trash" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.total}>
        <Text style={styles.totalText}>Total: ₹ {total.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>

      {/* Checkout Confirmation Modal */}
      <Modal visible={showConfirmation} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Order Summary</Text>
            
            <View style={styles.summaryContainer}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Items:</Text>
                <Text style={styles.summaryValue}>{itemCount}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Amount:</Text>
                <Text style={styles.summaryValue}>₹{total.toFixed(2)}</Text>
              </View>
            </View>

            <Text style={styles.confirmMessage}>
              Do you want to proceed with this order?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowConfirmation(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={confirmOrder}
              >
                <Text style={styles.confirmButtonText}>Confirm Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 0, backgroundColor: "#fff" },
  
  customHeader: {
    height: 60,
    backgroundColor: "#000080",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
    flexDirection: "row",
    gap: 15,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  itemBadge: {
    backgroundColor: "#ffd700",
    color: "#000080",
    fontWeight: "bold",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 14,
  },
  
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", paddingHorizontal: 20 },
  emptyText: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#000080", marginTop: 15 },
  emptySubtext: { fontSize: 16, color: "#666", fontStyle: "italic" },
  item: {
    backgroundColor: "#fff",
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    marginHorizontal: 15,
    marginTop: 15,
  },
  itemHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  itemImage: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: "#f2f2f2",
  },
  itemInfo: {
    flex: 1,
  },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 6, color: "#000080" },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  price: { fontSize: 14, color: "#666" },
  quantity: { fontSize: 14, fontWeight: "600", color: "#000080" },
  lineTotal: { fontSize: 16, fontWeight: "bold", color: "#ffd700", marginBottom: 10 },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  button: {
    padding: 10,
    borderRadius: 8,
    minWidth: 60,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  decreaseButton: { backgroundColor: "#dc143c" },
  increaseButton: { backgroundColor: "#000080" },
  removeButton: { backgroundColor: "#ffd700", borderWidth: 1, borderColor: "#daa520" },
  buttonText: { color: "#fff", fontWeight: "bold" },
  total: {
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    borderRadius: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalText: { fontSize: 20, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#000080" },
  checkoutButton: {
    backgroundColor: "#000080",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  checkoutText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    width: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000080",
    marginBottom: 20,
    textAlign: "center",
  },

  summaryContainer: {
    backgroundColor: "#f0f0f5",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  summaryLabel: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },

  summaryValue: {
    fontSize: 16,
    color: "#000080",
    fontWeight: "bold",
  },

  confirmMessage: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 24,
  },

  modalButtons: {
    flexDirection: "row",
    gap: 12,
  },

  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  cancelButton: {
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#ddd",
  },

  confirmButton: {
    backgroundColor: "#000080",
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
  },

  confirmButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
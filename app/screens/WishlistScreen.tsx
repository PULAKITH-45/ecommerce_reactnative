import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function WishlistScreen() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>❤️ Your wishlist is empty!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <View style={styles.btnRow}>
                <TouchableOpacity
                  style={styles.cartBtn}
                  onPress={() => {
                    addToCart(item);
                    removeFromWishlist(item.id);
                  }}
                >
                  <Text style={styles.cartBtnText}>Move to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromWishlist(item.id)}
                >
                  <Text style={styles.removeBtnText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, color: '#999' },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 12,
    marginBottom: 10, flexDirection: 'row', elevation: 3,
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 14, color: '#6200ee', marginTop: 4 },
  category: { fontSize: 12, color: '#999', marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  cartBtn: { backgroundColor: '#6200ee', padding: 8, borderRadius: 8, flex: 1 },
  cartBtnText: { color: '#fff', fontSize: 12, textAlign: 'center', fontWeight: '600' },
  removeBtn: { backgroundColor: '#f44336', padding: 8, borderRadius: 8 },
  removeBtnText: { color: '#fff', fontSize: 12 },
});
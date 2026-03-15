import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';

export default function ProductListScreen() {
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({
              pathname: '/screens/ProductDetailScreen',
              params: { id: item.id }
            })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
            <Text style={styles.category}>{item.category}</Text>
            <View style={styles.btnRow}>
              <TouchableOpacity
                style={styles.cartBtn}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.cartBtnText}>Add to Cart</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  isWishlisted(item.id)
                    ? removeFromWishlist(item.id)
                    : addToWishlist(item)
                }
              >
                <Text style={styles.heart}>
                  {isWishlisted(item.id) ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  search: {
    backgroundColor: '#fff', borderRadius: 10, padding: 12,
    marginBottom: 10, borderWidth: 1, borderColor: '#ddd', fontSize: 15,
  },
  row: { justifyContent: 'space-between' },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 10,
    marginBottom: 12, width: '48%', elevation: 3,
  },
  image: { width: '100%', height: 120, borderRadius: 8, marginBottom: 8 },
  name: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 14, color: '#6200ee', fontWeight: '600', marginTop: 2 },
  category: { fontSize: 11, color: '#999', marginTop: 2 },
  btnRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, justifyContent: 'space-between' },
  cartBtn: { backgroundColor: '#6200ee', padding: 6, borderRadius: 8, flex: 1, marginRight: 6 },
  cartBtnText: { color: '#fff', fontSize: 11, textAlign: 'center', fontWeight: '600' },
  heart: { fontSize: 20 },
});
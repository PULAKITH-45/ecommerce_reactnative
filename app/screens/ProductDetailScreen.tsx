import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { products } from '../../data/products';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const product = products.find(p => p.id === String(id));

  if (!product) {
    return (
      <View style={styles.empty}>
        <Text>Product not found!</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.name}>{product.name}</Text>
          <TouchableOpacity
            onPress={() =>
              isWishlisted(product.id)
                ? removeFromWishlist(product.id)
                : addToWishlist(product)
            }
          >
            <Text style={styles.heart}>
              {isWishlisted(product.id) ? '❤️' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.price}>₹{product.price}</Text>
        <Text style={styles.category}>Category: {product.category}</Text>
        <Text style={styles.descTitle}>Description</Text>
        <Text style={styles.desc}>{product.description}</Text>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => {
            addToCart(product);
            router.back();
          }}
        >
          <Text style={styles.cartBtnText}>Add to Cart 🛒</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 300 },
  content: { padding: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#333', flex: 1 },
  heart: { fontSize: 28 },
  price: { fontSize: 22, color: '#6200ee', fontWeight: 'bold', marginTop: 8 },
  category: { fontSize: 14, color: '#999', marginTop: 4 },
  descTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 16 },
  desc: { fontSize: 15, color: '#666', marginTop: 8, lineHeight: 24 },
  cartBtn: {
    backgroundColor: '#6200ee', padding: 16,
    borderRadius: 12, alignItems: 'center', marginTop: 24,
  },
  cartBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  backBtn: {
    backgroundColor: '#fff', padding: 16,
    borderRadius: 12, alignItems: 'center', marginTop: 12,
    borderWidth: 1, borderColor: '#ddd',
  },
  backBtnText: { color: '#333', fontSize: 16 },
});
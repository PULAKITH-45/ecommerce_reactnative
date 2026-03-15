import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { CartProvider, useCart } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';

function TabLayout() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: '#999',
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Products',
          tabBarIcon: () => <Text>🛍️</Text>,
        }}
      />
      <Tabs.Screen
        name="screens/CartScreen"
        options={{
          title: 'Cart',
          tabBarIcon: () => <Text>🛒</Text>,
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
        }}
      />
      <Tabs.Screen
        name="screens/WishlistScreen"
        options={{
          title: 'Wishlist',
          tabBarIcon: () => <Text>❤️</Text>,
        }}
      />
      <Tabs.Screen
        name="screens/ProfileScreen"
        options={{
          title: 'Profile',
          tabBarIcon: () => <Text>👤</Text>,
        }}
      />
      <Tabs.Screen
        name="screens/ProductDetailScreen"
        options={{
          href: null,
          title: 'Product Detail',
        }}
      />
    </Tabs>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <WishlistProvider>
        <TabLayout />
      </WishlistProvider>
    </CartProvider>
  );
}
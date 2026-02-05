import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useCartStore } from '../store/cartStore';

export default function CartBadge() {
  const count = useCartStore((state) => state.count);

  if (count === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
      </View>
      <Text style={styles.cartIcon}>🛒</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
    position: 'relative',
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

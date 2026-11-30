import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        accessibilityLabel={product.name}
      />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%', // 2 cards per row
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: '#DCE3F0', // shows while loading or if the image fails
  },
  body: {
    padding: 10,
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E2A4A',
    minHeight: 36, // reserve 2 lines so cards in a row line up
  },
  quantity: {
    fontSize: 12,
    color: '#7A8599',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E2A4A',
  },
  addButton: {
    backgroundColor: '#F5B700',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  pressed: {
    opacity: 0.7,
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E2A4A',
  },
});

import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, Image, StyleSheet, Text, View } from 'react-native';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // find: ONE category (or undefined if the id is unknown)
  const category = categories.find((item) => item.id === id);

  // filter: ALL products linked to this category (possibly an empty array)
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(
      'Cart coming soon',
      `${product.name} (₹${product.price}) can't be added yet — the cart is coming soon!`,
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {/* Invalid id: a completely different view from the empty-category state */}
      {!category ? (
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🔍</Text>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.messageText}>
            There is no category with ID &quot;{id}&quot;. Go back and pick one from Home.
          </Text>
        </View>
      ) : (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="automatic" // iOS: start content below the see-through header
          ListHeaderComponent={
            <View style={styles.header}>
              <Image source={{ uri: category.image }} style={styles.banner} />
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.meta}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}{' '}
                available on campus
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>📦</Text>
              <Text style={styles.emptyTitle}>Restocking soon</Text>
              <Text style={styles.messageText}>
                {category.name} is a real category, but there are no products in it yet. Check back
                after the next campus delivery!
              </Text>
            </View>
          }
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  header: {
    gap: 8,
    marginBottom: 16,
  },
  row: {
    justifyContent: 'space-between', // 2 cards per row, gap in the middle
  },
  banner: {
    width: '100%',
    height: 140,
    borderRadius: 16,
    backgroundColor: '#DCE3F0',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E2A4A',
  },
  meta: {
    fontSize: 14,
    color: '#7A8599',
  },
  empty: {
    alignItems: 'center',
    backgroundColor: '#FFF6D6',
    borderRadius: 16,
    padding: 24,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E2A4A',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A5568',
    textAlign: 'center',
  },
});

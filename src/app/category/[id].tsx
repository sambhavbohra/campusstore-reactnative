import { Stack, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the matching category, or undefined if the id is unknown
  const category = categories.find((item) => item.id === id);

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="automatic" // iOS: start content below the see-through header
        >
          <Image source={{ uri: category.image }} style={styles.banner} />
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>Category ID: {category.id}</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderTitle}>🛍️ Products coming next</Text>
            <Text style={styles.placeholderText}>
              {category.name} items will appear here in the next update.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🔍</Text>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.placeholderText}>
            There is no category with ID &quot;{id}&quot;. Go back and pick one from Home.
          </Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  banner: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    backgroundColor: '#DCE3F0',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E2A4A',
  },
  meta: {
    fontSize: 13,
    color: '#7A8599',
  },
  placeholder: {
    backgroundColor: '#FFF6D6',
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  placeholderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E2A4A',
  },
  placeholderText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A5568',
    textAlign: 'center',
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
});

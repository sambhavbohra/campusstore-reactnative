import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';
import { products } from '@/data/products';

const steps = [
  { id: '1', text: 'Pick a category from Home or from the list below.' },
  { id: '2', text: 'Browse products with their pack size and ₹ price.' },
  { id: '3', text: 'Tap ADD — the campus cart is coming soon!' },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>
          Your one-stop shop for everything between lectures and lights-out.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How it works</Text>
          {steps.map((step) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>{step.id}</Text>
              </View>
              <Text style={styles.stepText}>{step.text}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Jump to a category</Text>
        {categories.map((category) => {
          const count = products.filter((product) => product.categoryId === category.id).length;
          return (
            <Pressable
              key={category.id}
              style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}
              onPress={() =>
                router.push({ pathname: '/category/[id]', params: { id: category.id } })
              }
              accessibilityRole="button"
              accessibilityLabel={`Open ${category.name}, ${count} items`}>
              <Text style={styles.linkName}>{category.name}</Text>
              <Text style={styles.linkCount}>
                {count > 0 ? `${count} items ›` : 'Restocking ›'}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },
  content: {
    padding: 16,
    paddingBottom: 100, // ponytail: clears the native tab bar
    gap: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E2A4A',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A5568',
  },
  card: {
    backgroundColor: '#1E2A4A',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F5B700',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5B700',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E2A4A',
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E2A4A',
    marginTop: 8,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  linkName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E2A4A',
  },
  linkCount: {
    fontSize: 14,
    color: '#7A8599',
  },
});

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const router = useRouter();

  // Navigate to the single dynamic route, passing the tapped category's id
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Header: app identity */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.appName}>CampusStore</Text>
            <View style={styles.locationPill}>
              <Text style={styles.locationText}>📍 North Campus</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>
          <Text style={styles.subTagline}>Delivering to Hostel Block C • Gate 2</Text>
        </View>

        {/* Controlled search: the TextInput shows whatever is in searchQuery */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8599"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim() !== '' && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}

        {/* Category section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Everything a student needs between lectures, labs and late-night study sessions —
            stationery, snacks, study gear, water bottles and hostel room essentials, all in one
            place.
          </Text>
          <Text style={styles.sectionText}>
            Browse by category to find what you need before your next class starts.
          </Text>
        </View>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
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
    gap: 16,
  },
  header: {
    backgroundColor: '#1E2A4A',
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap', // on narrow phones the location pill drops to the next line
    gap: 8,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  locationPill: {
    backgroundColor: '#F5B700',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E2A4A',
  },
  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F5B700',
  },
  subTagline: {
    fontSize: 13,
    color: '#C9D1E3',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DBE8',
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1E2A4A',
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  clearText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7A8599',
  },
  searchPreview: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#1E2A4A',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E2A4A',
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A5568',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

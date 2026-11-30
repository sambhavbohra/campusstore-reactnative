import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%', // 2 columns; the remaining 4% is the gap between them
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E7F0',
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#DCE3F0', // shows while loading or if the image fails
  },
  name: {
    padding: 10,
    fontSize: 15,
    fontWeight: '700',
    color: '#1E2A4A',
  },
});

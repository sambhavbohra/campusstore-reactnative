export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=70',
  },
  {
    id: '2',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=70',
  },
  {
    id: '4',
    name: 'Bottles',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=70',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=70',
  },
  {
    // Valid category with NO products yet — shows the FlatList empty state
    id: '6',
    name: 'Lab Supplies',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=70',
  },
];

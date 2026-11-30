export type Product = {
  id: string;
  categoryId: string; // must match a Category id in categories.ts
  name: string;
  price: number; // in rupees; the ₹ symbol is added in the UI
  quantity: string; // pack size shown to the student
  image: string;
};

const img = (photo: string) => `https://images.unsplash.com/photo-${photo}?w=400&q=70`;

export const products: Product[] = [
  // Stationery (categoryId '1')
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Ruled Notebooks',
    price: 180,
    quantity: 'Pack of 3 • A5',
    image: img('1531346878377-a5be20888e57'),
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Smooth-Flow Blue Ballpoint Pens',
    price: 120,
    quantity: 'Pack of 10',
    image: img('1585336261022-680e295ce3fe'),
  },

  // Snacks (categoryId '2')
  {
    id: 'p3',
    categoryId: '2',
    name: 'Masala Potato Chips',
    price: 20,
    quantity: '52 g',
    image: img('1566478989037-eec170784d0b'),
  },
  {
    id: 'p4',
    categoryId: '2',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: img('1499636136210-6f4ee915583e'),
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Late-Night Instant Noodles',
    price: 56,
    quantity: 'Pack of 4',
    image: img('1612929633738-8fe44f7ec841'),
  },

  // Study Gear (categoryId '3')
  {
    id: 'p6',
    categoryId: '3',
    name: 'Over-Ear Study Headphones',
    price: 599,
    quantity: '1 unit',
    image: img('1505740420928-5e560c06d30e'),
  },
  {
    id: 'p7',
    categoryId: '3',
    name: 'Desk Calculator',
    price: 450,
    quantity: '1 unit',
    image: img('1564939558297-fc396f18e5c7'),
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Campus Laptop Backpack',
    price: 999,
    quantity: '1 unit • fits 15"',
    image: img('1553062407-98eeb64c6a62'),
  },

  // Bottles (categoryId '4')
  {
    id: 'p9',
    categoryId: '4',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L',
    image: img('1523362628745-0c100150b504'),
  },
  {
    id: 'p10',
    categoryId: '4',
    name: 'Gym Shaker Bottle',
    price: 249,
    quantity: '700 ml',
    image: img('1610824352934-c10d87b700cc'),
  },

  // Room Essentials (categoryId '5')
  {
    id: 'p11',
    categoryId: '5',
    name: 'LED Study Desk Lamp',
    price: 699,
    quantity: '1 unit',
    image: img('1507473885765-e6ed057f782c'),
  },
  {
    id: 'p12',
    categoryId: '5',
    name: 'Soft Hostel Pillow',
    price: 349,
    quantity: '1 unit',
    image: img('1584100936595-c0654b55a2e2'),
  },
  {
    id: 'p13',
    categoryId: '5',
    name: 'Ceramic Coffee Mug',
    price: 149,
    quantity: '350 ml',
    image: img('1514228742587-6b1558fcca3d'),
  },
];

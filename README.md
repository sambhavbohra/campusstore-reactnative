# CampusStore 🎒

A mobile campus-essentials browsing app built with Expo + React Native + TypeScript + Expo Router.
Students can explore stationery, snacks, study gear, bottles, room essentials and lab supplies.
Browsing only — no cart, no checkout.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `i` / `a` for a simulator, or `w` for the web version.

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)            ← native tabs, header hidden   (src/app/(tabs)/_layout.tsx)
│   ├── Home          ← index.tsx: search + category grid
│   └── Explore       ← explore.tsx: how it works + quick category links
└── category/[id]     ← one dynamic screen, pushed on top of the tabs
                        from Home or Explore with router.push
```

- Home / Explore → tap a category → `router.push({ pathname: '/category/[id]', params: { id } })`
- Category screen → Back → returns to the tab you came from (tab bar visible again)
- Unknown id (e.g. `/category/999`) → "Category not found" view

## Folder tree

```text
src/
  app/
    _layout.tsx           Root Stack
    (tabs)/
      _layout.tsx         Native tab navigator (Home, Explore)
      index.tsx           Home: header, controlled search, category grid
      explore.tsx         Explore: how it works + category links
    category/
      [id].tsx            Dynamic category screen: FlatList of products
  components/
    CategoryCard.tsx      Reusable category card (Pressable + Image)
    ProductCard.tsx       Reusable product card with ADD button
    app-tabs.tsx          Native tabs used by (tabs)/_layout.tsx (+ .web.tsx)
  data/
    categories.ts         Category type + 6 categories
    products.ts           Product type + 13 products
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must match a Category id
  name: string;
  price: number; // rupees; "₹" is added in the UI
  quantity: string; // pack size, e.g. "Pack of 10"
  image: string;
};
```

Component props:

```ts
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
```

Catalog: 6 categories, 13 products. Products per category: Stationery 2, Snacks 3,
Study Gear 3, Bottles 2, Room Essentials 3, **Lab Supplies 0** (deliberately empty to show the
empty state).

## Test scenarios

| # | Scenario | Expected result |
|---|---|---|
| 1 | Open the app | Home shows header, search box, "Shop by Category" and 6 category cards (2 per row) |
| 2 | Type in search | ✕ button appears; "Searching for: …" preview shows the trimmed text |
| 3 | Type only spaces | ✕ appears, but no "Searching for" preview |
| 4 | Tap ✕ | Input clears; ✕ and preview disappear |
| 5 | Tap each category with products | Opens that category; title and products match; 2 cards per row |
| 6 | Check every product | No product appears in the wrong category |
| 7 | Tap ADD | Alert names that exact product and says the cart is coming soon; nothing else changes |
| 8 | Open **Lab Supplies** | Header/banner show, then the "Restocking soon" empty state (ListEmptyComponent) |
| 9 | Open `/category/999` (web: `localhost:8081/category/999`) | "Category not found" view, title "Category", no crash |
| 10 | Back from a category | Returns to the previous tab; tab bar is visible again |
| 11 | Explore tab | Shows "How it works" and category links with item counts; each link opens the right category |

## Milestones

### Assignment 1 — Static Home shell
- Home screen (now `src/app/(tabs)/index.tsx`) with header: app name, tagline ("Ready for your next class"), campus location pill, all in a `flexDirection: 'row'` header row.
- Uncontrolled search `TextInput` with placeholder.
- `ScrollView` with a "Shop by Category" title and intro text.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; all text inside `<Text>`.

### Assignment 2 — Interactive Home + data-driven categories
- Search is now a **controlled** `TextInput`: `searchQuery` state with `value` / `onChangeText`.
- A ✕ clear button appears only when the input is not empty.
- When `searchQuery.trim()` is not empty, a "Searching for: ..." preview is shown (no filtering).
- `src/data/categories.ts` exports the `Category` type and the campus categories.
- `src/components/CategoryCard.tsx` is a reusable, accessible `Pressable` card with a typed `onPress` callback.
- Home renders the cards with `categories.map(...)` (keyed by `category.id`) in a 2-column `flexWrap` grid.
- Tapping a card showed an `Alert` with that category's name (replaced by navigation in A3).

### Assignment 3 — Category navigation
- Root `src/app/_layout.tsx` is a **Stack**; Home and Explore live in `src/app/(tabs)/`, whose `_layout.tsx` renders the native tab navigator.
- One dynamic screen, `src/app/category/[id].tsx`, handles every category.
- Tapping a card calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and uses `categories.find(...)`.
- Header title is `category?.name ?? 'Category'`. Unknown IDs show "Category not found" without crashing.

### Assignment 4 — Product data and reusable cards
- `src/data/products.ts` exports the `Product` type and 13 campus products; every `categoryId` matches a real `category.id`.
- `price` is a `number` in data; `₹` is only added in the UI.
- `src/components/ProductCard.tsx` shows image, name (max 2 lines), pack size, ₹ price and ADD.
- The category screen used `products.filter(product => product.categoryId === id)` with `ScrollView` + `map`.
- ADD shows a product-specific "Cart coming soon" alert. No cart state, counters or storage.

### Assignment 5 — FlatList catalog + empty/invalid states + polish
- Category products are rendered with a **`FlatList`**: `data={categoryProducts}`, `renderItem={({ item }) => <ProductCard … />}`, `keyExtractor={(item) => item.id}`, `numColumns={2}`.
- `columnWrapperStyle` spaces the two cards in each row; banner, title and item count are in `ListHeaderComponent`.
- `ListEmptyComponent` shows a "Restocking soon" message for a **valid** category with zero products (Lab Supplies).
- An **invalid** id shows a different "Category not found" view (no list, no banner).
- Explore tab replaced the Expo starter content with CampusStore content: "How it works" and category quick links with item counts.
- Removed unused starter template files (hint-row, web-badge, collapsible, unused images).

## Screenshots

### Assignment 1

| Home | Search focused |
|---|---|
| <img src="screenshots/assignment-1/home.png" width="250" /> | <img src="screenshots/assignment-1/home-search-keyboard.png" width="250" /> |

Demo: [screenshots/assignment-1/Assignment1.MP4](screenshots/assignment-1/Assignment1.MP4)

### Assignment 2

| Category grid | Category alert | Search preview |
|---|---|---|
| <img src="screenshots/assignment-2/category-grid.png" width="220" /> | <img src="screenshots/assignment-2/category-alert.png" width="220" /> | <img src="screenshots/assignment-2/search-preview.png" width="220" /> |

Demo: [screenshots/assignment-2/Assignment2.MP4](screenshots/assignment-2/Assignment2.MP4)

### Assignment 3

| Category detail (Stack) | Home with tabs |
|---|---|
| <img src="screenshots/assignment-3/category-detail.png" width="220" /> | <img src="screenshots/assignment-3/home-search-tabs.png" width="220" /> |

Invalid route `/category/999`:

<img src="screenshots/assignment-3/category-not-found.png" width="600" />

Demo: [screenshots/assignment-3/Assignment3.MP4](screenshots/assignment-3/Assignment3.MP4)

### Assignment 4

| Stationery | Study Gear | ADD alert |
|---|---|---|
| <img src="screenshots/assignment-4/stationery-products.png" width="220" /> | <img src="screenshots/assignment-4/study-gear-products.png" width="220" /> | <img src="screenshots/assignment-4/snacks-add-alert.png" width="220" /> |

| Bottles | Room Essentials |
|---|---|
| <img src="screenshots/assignment-4/bottles-products.png" width="220" /> | <img src="screenshots/assignment-4/room-essentials-products.png" width="220" /> |

Demo: [screenshots/assignment-4/Assignment4.MP4](screenshots/assignment-4/Assignment4.MP4)

### Assignment 5

| Home (6 categories) | Valid empty category (ListEmptyComponent) |
|---|---|
| <img src="screenshots/assignment-5/home-six-categories.png" width="220" /> | <img src="screenshots/assignment-5/empty-category.png" width="220" /> |

Invalid route `/category/999` — a different view from the empty state:

<img src="screenshots/assignment-5/category-not-found.png" width="600" />

Demo: [screenshots/assignment-5/Assignment5.MP4](screenshots/assignment-5/Assignment5.MP4)

# CampusStore 🎒

A mobile campus-essentials browsing app built with Expo + React Native + TypeScript + Expo Router.
Students can explore stationery, snacks, study gear, bottles and hostel room essentials.
Browsing only — no checkout.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `i` / `a` for a simulator.

## Milestones

### Assignment 1 — Static Home shell
- `src/app/index.tsx` rebuilt as the CampusStore Home screen.
- Header: app name, tagline ("Ready for your next class"), campus location pill, all in a `flexDirection: 'row'` header row.
- Uncontrolled search `TextInput` with placeholder.
- `ScrollView` with a "Shop by Category" title and intro text.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; all text inside `<Text>`.

### Assignment 2 — Interactive Home + data-driven categories
- Search is now a **controlled** `TextInput`: `searchQuery` state with `value` / `onChangeText`.
- A ✕ clear button appears only when the input is not empty.
- When `searchQuery.trim()` is not empty, a "Searching for: ..." preview is shown (no filtering yet).
- `src/data/categories.ts` exports the `Category` type `{ id, name, image }` and 5 campus categories.
- `src/components/CategoryCard.tsx` is a reusable, accessible `Pressable` card that takes `category: Category` and `onPress: (category: Category) => void`.
- Home renders the cards with `categories.map(...)` (keyed by `category.id`) in a 2-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

### Assignment 3 — Category navigation
- Root `src/app/_layout.tsx` is now a **Stack**; Home and Explore moved into `src/app/(tabs)/`, whose `_layout.tsx` renders the existing native tab navigator.
- One dynamic screen, `src/app/category/[id].tsx`, handles every category (no per-category files).
- Tapping a category card calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of showing an alert.
- The category screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and looks it up with `categories.find(...)`.
- Header title is `category?.name ?? 'Category'`; the screen shows the category name and a "Products coming next" placeholder.
- Unknown IDs (e.g. `/category/999`) show a "Category not found" message instead of crashing. Back returns to Home.

**Navigation flow**

```text
Root Stack
├── (tabs)            ← native tabs, header hidden
│   ├── Home          ← index.tsx: search + category grid
│   └── Explore       ← explore.tsx
└── category/[id]     ← pushed on top of the tabs when a card is tapped
```

## Screenshots

### Assignment 1

| Home | Search focused |
|---|---|
| <img src="screenshots/assignment-1/home.png" width="250" /> | <img src="screenshots/assignment-1/home-search-keyboard.png" width="250" /> |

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

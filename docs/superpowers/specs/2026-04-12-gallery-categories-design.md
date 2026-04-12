# Gallery Categories Design

## Goal

Replace the current hardcoded 10-image mosaic gallery with a dynamic, category-filtered gallery that:
- Shows all images (folder + general) by default ("הכל")
- Allows filtering by category: בשרי | דגים | חלבי
- General images (outside folders) appear only in "הכל"
- Scales when new images are added to `galleryData.ts`

## Data Layer

**New file: `src/data/galleryData.ts`**

```ts
export type GalleryImage = { src: string; label: string }
export type GalleryCategory = { id: string; label: string; images: GalleryImage[] }
```

- `categories` array: one entry per folder (meat/fish/milk), each with id, Hebrew label, and image list
- `generalImages` array: the 10 existing images (hero, step-1…6, MEET/FISH/MILK-MENU) — shown only in "הכל"
- Image `src` values use `${BASE_URL}images/<folder>/<file>` for folder images and `${BASE_URL}images/<file>` for general

**Current images:**
- general (10): hero.jpeg, step-1…6.jpeg, MEET-MENU.jpeg, FISH-MENU.jpeg, MILK-MENU.jpeg
- fish (7): IMG_4758, IMG_4763, IMG_4766, IMG_4767, IMG_4770, IMG_4773, IMG_4811 (.PNG)
- meat (4): IMG_4762, IMG_4765, IMG_4809, IMG_4810 (.PNG)
- milk (8): IMG_4756, IMG_4757, IMG_4759, IMG_4761, IMG_4788, IMG_4789, IMG_4798, IMG_4799 (.PNG)

## UI — Filter Tabs

RTL tab bar below the section header, styled to match existing brand:
- Tabs: **הכל | בשרי | דגים | חלבי**
- Active tab: orange underline + white text
- Inactive: zinc-500 text, hover zinc-300
- Framer Motion `AnimatePresence` for smooth grid transitions

## UI — Grid Layout

Replaces the hardcoded `data-idx` CSS mosaic.

- CSS Grid: 2 cols mobile, 4 cols desktop
- First image in every filtered view spans 2 cols × 2 rows (featured cell) — preserves mosaic feel
- Remaining images: uniform 1×1 cells
- Same hover effects: scale(1.08) on img, overlay, label-wrap slide-up, cell-num
- Same lightbox (no changes needed — driven by index into active filtered list)
- Grid positions driven by `:nth-child` not `data-idx`, so no hardcoded index CSS needed

## Files Changed

| File | Change |
|------|--------|
| `src/data/galleryData.ts` | New — category + general image data |
| `src/components/Gallery.tsx` | Replace static `images` array + hardcoded CSS with data-driven grid + filter tabs |

## Adding Images in the Future

Add filename to the relevant category's `images` array in `galleryData.ts`. No other changes needed.

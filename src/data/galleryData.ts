const BASE = import.meta.env.BASE_URL

export type GalleryImage = { src: string; label: string }
export type GalleryCategory = { id: string; label: string; images: GalleryImage[] }

// Images that appear only in "הכל" (outside category folders)
export const generalImages: GalleryImage[] = [
  { src: `${BASE}images/hero.jpeg`,      label: 'פתיחת ערב' },
  { src: `${BASE}images/step-1.jpeg`,    label: 'קבלת אורחים' },
  { src: `${BASE}images/step-2.jpeg`,    label: 'כוסית פתיחה' },
  { src: `${BASE}images/step-3.jpeg`,    label: 'מנות פתיחה' },
  { src: `${BASE}images/step-4.jpeg`,    label: 'המטבח הפתוח' },
  { src: `${BASE}images/step-5.jpeg`,    label: 'עיקריות' },
  { src: `${BASE}images/step-6.jpeg`,    label: 'קינוח' },
  { src: `${BASE}images/MEET-MENU.jpeg`, label: 'תפריט בשרי' },
  { src: `${BASE}images/FISH-MENU.jpeg`, label: 'תפריט דגים' },
  { src: `${BASE}images/MILK-MENU.jpeg`, label: 'תפריט חלבי' },
]

// Category folders — add filenames here when you add images to a folder
export const categories: GalleryCategory[] = [
  {
    id: 'meat',
    label: 'בשרי',
    images: [
      { src: `${BASE}images/meat/IMG_4762.PNG`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4765.PNG`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4809.PNG`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4810.PNG`, label: 'בשרי' },
    ],
  },
  {
    id: 'fish',
    label: 'דגים',
    images: [
      { src: `${BASE}images/fish/IMG_4758.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4763.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4766.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4767.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4770.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4773.PNG`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4811.PNG`, label: 'דגים' },
    ],
  },
  {
    id: 'milk',
    label: 'חלבי',
    images: [
      { src: `${BASE}images/milk/IMG_4756.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4757.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4759.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4761.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4788.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4789.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4798.PNG`, label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4799.PNG`, label: 'חלבי' },
    ],
  },
]

// Featured image shown enlarged as first item in "הכל"
export const featuredImage: GalleryImage = {
  src: `${BASE}images/hero.jpeg`,
  label: 'פתיחת ערב',
}

// All images combined for "הכל" tab
export function getAllImages(): GalleryImage[] {
  return [featuredImage, ...categories.flatMap(c => c.images)]
}

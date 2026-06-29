const BASE = import.meta.env.BASE_URL

export type GalleryImage = { src: string; label: string; type?: 'video' }
export type GalleryCategory = { id: string; label: string; images: GalleryImage[] }

// General images (root images folder — desserts, salads, misc)
export const generalImages: GalleryImage[] = [
  { src: `${BASE}images/IMG_4755.PNG`, label: 'קינוח' },
  { src: `${BASE}images/IMG_4768.PNG`, label: 'קינוח' },
  { src: `${BASE}images/IMG_4769.PNG`, label: 'מנה' },
  { src: `${BASE}images/IMG_4771.PNG`, label: 'מנה' },
  { src: `${BASE}images/IMG_4776.PNG`, label: 'סלט' },
  { src: `${BASE}images/IMG_4790.PNG`, label: 'מנה' },
  { src: `${BASE}images/IMG_4797.PNG`, label: 'מנה' },
  { src: `${BASE}images/IMG_4812.PNG`, label: 'קינוח' },
  { src: `${BASE}images/IMG_4813.PNG`, label: 'מנה' },
]

export const categories: GalleryCategory[] = [
  {
    id: 'meat',
    label: 'בשרי',
    images: [
      { src: `${BASE}images/meat/IMG_4762.PNG`,      label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4765.PNG`,      label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4809.PNG`,      label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_4810.PNG`,      label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5071.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5078.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5079.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5081.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5085.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5093.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5097.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5100.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5103.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5137.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5429.JPG.jpeg`, label: 'בשרי' },
      { src: `${BASE}images/meat/IMG_5214.mp4`,      label: 'בשרי', type: 'video' },
      { src: `${BASE}images/meat/IMG_5220.mp4`,      label: 'בשרי', type: 'video' },
      { src: `${BASE}images/meat/IMG_5221.mp4`,      label: 'בשרי', type: 'video' },
      { src: `${BASE}images/meat/IMG_5290.mp4`,      label: 'בשרי', type: 'video' },
      { src: `${BASE}images/meat/IMG_5447.mp4`,      label: 'בשרי', type: 'video' },
    ],
  },
  {
    id: 'fish',
    label: 'דגים',
    images: [
      { src: `${BASE}images/fish/IMG_4758.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4763.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4766.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4767.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4770.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4773.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_4811.PNG`,      label: 'דגים' },
      { src: `${BASE}images/fish/IMG_5114.JPG.jpeg`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_5162.JPG.jpeg`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_5169.JPG.jpeg`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_5193.JPG.jpeg`, label: 'דגים' },
      { src: `${BASE}images/fish/IMG_5231.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5234.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5240.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5243.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5263.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5274.mp4`,      label: 'דגים', type: 'video' },
      { src: `${BASE}images/fish/IMG_5305.mp4`,      label: 'דגים', type: 'video' },
    ],
  },
  {
    id: 'milk',
    label: 'חלבי',
    images: [
      { src: `${BASE}images/milk/IMG_4756.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4757.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4759.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4761.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4788.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4789.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4798.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_4799.PNG`,      label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_5380.JPEG`,     label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_5386.JPEG`,     label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_5387.JPEG`,     label: 'חלבי' },
      { src: `${BASE}images/milk/IMG_5311.mp4`,      label: 'חלבי', type: 'video' },
      { src: `${BASE}images/milk/IMG_5357.mp4`,      label: 'חלבי', type: 'video' },
      { src: `${BASE}images/milk/IMG_5482.mp4`,      label: 'חלבי', type: 'video' },
    ],
  },
]

export const featuredImage: GalleryImage = {
  src: `${BASE}images/hero.jpeg`,
  label: 'פתיחת ערב',
}

export function getAllImages(): GalleryImage[] {
  return [featuredImage, ...categories.flatMap(c => c.images), ...generalImages]
}

export interface GalleryImage { id: string; alt: string; label: string; ratio: number }

/** ratio = height / width. Mixed ratios give the masonry its rhythm. */
export const gallery: GalleryImage[] = [
  { id: '1594212699903-ec8a3eca50f5', alt: 'Burger with a cone of fries', label: 'Burgers', ratio: 1.25 },
  { id: '1554118811-1e0d58224f24', alt: 'Bright café interior with tables', label: 'Ambience', ratio: 0.75 },
  { id: '1513104890138-7c749659a591', alt: 'Pizza cut into slices', label: 'Pizza', ratio: 1 },
  { id: '1563379926898-05f4575a45d8', alt: 'Pasta served in a pan', label: 'Pasta', ratio: 1.3 },
  { id: '1551538827-9c037cb4f32a', alt: 'Glass of mojito with lime and mint', label: 'Mojitos', ratio: 1.4 },
  { id: '1541658016709-82535e94bc69', alt: 'Loaded milkshake topped with sweets', label: 'Milkshakes', ratio: 1.2 },
  { id: '1559925393-8be0ec4767c8', alt: 'Café seating with warm light', label: 'Ambience', ratio: 0.8 },
  { id: '1630384060421-cb20d0e0649d', alt: 'Fries in a basket', label: 'Fries', ratio: 1 },
  { id: '1539252554453-80ab65ce3586', alt: 'Stacked sandwiches', label: 'Sandwiches', ratio: 1.25 },
  { id: '1577219491135-ce391730fb2c', alt: 'Chef plating food in the kitchen', label: 'Kitchen', ratio: 1.35 },
  { id: '1600891964599-f61ba0e24092', alt: 'Table spread with several dishes', label: 'Sharing', ratio: 0.8 },
  { id: '1565299624946-b28f40a0ae38', alt: 'Vegetable pizza from above', label: 'Pizza', ratio: 1.1 },
]

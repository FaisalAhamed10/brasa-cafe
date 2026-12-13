/**
 * Central, editable menu. Prices are SAMPLE values — replace them with your real
 * prices before going live. Photos are Unsplash photo ids (see src/lib/image.ts).
 */
export type CategoryId =
  | 'burgers' | 'pasta' | 'mojitos' | 'milkshakes' | 'starters' | 'pizza' | 'fries' | 'sandwiches'

export interface Category { id: CategoryId; label: string; blurb: string; photo: string }

export interface MenuItem {
  id: string
  category: CategoryId
  name: string
  description: string
  details: string
  price: number
  veg: boolean
  bestseller?: boolean
  photo: string
}

export const categories: Category[] = [
  { id: 'burgers', label: 'Burgers', blurb: 'Seared, stacked, unapologetic.', photo: '1586190848861-99aa4a171e90' },
  { id: 'pasta', label: 'Pasta', blurb: 'Silky sauces, tossed to order.', photo: '1612874742237-6526221588e3' },
  { id: 'mojitos', label: 'Mojitos', blurb: 'Muddled mint, crushed ice.', photo: '1513558161293-cdaf765ed2fd' },
  { id: 'milkshakes', label: 'Milkshakes', blurb: 'Thick, cold, a little excessive.', photo: '1572490122747-3968b75cc699' },
  { id: 'starters', label: 'Starters', blurb: 'Small plates, big appetite.', photo: '1572695157366-5e585ab2b69f' },
  { id: 'pizza', label: 'Pizza', blurb: 'Blistered crust, bright sauce.', photo: '1574071318508-1cdbab80d002' },
  { id: 'fries', label: 'Fries', blurb: 'Crisp outside, fluffy within.', photo: '1630384060421-cb20d0e0649d' },
  { id: 'sandwiches', label: 'Sandwiches', blurb: 'Pressed, layered, generous.', photo: '1553909489-cd47e0907980' },
]

export const menu: MenuItem[] = [
  // Burgers
  { id: 'signature-burger', category: 'burgers', name: 'Signature Burger', price: 349, veg: false, bestseller: true, photo: '1586190848861-99aa4a171e90',
    description: 'Flame-seared patty, aged cheddar, house pickles, smoky sauce.',
    details: 'Toasted brioche bun, a hand-pressed patty seared hard on the grill, melted cheddar, crisp lettuce, tomato, pickles and our smoky signature sauce.' },
  { id: 'double-smash', category: 'burgers', name: 'Double Smash Stack', price: 399, veg: false, photo: '1553979459-d2229ba7433b',
    description: 'Two crisp-edged smashed patties, double cheese, caramelised onion.',
    details: 'Two thin patties smashed on a hot plate for lacy edges, two slices of cheese, slow-caramelised onions and mustard mayo.' },
  { id: 'crispy-chicken-burger', category: 'burgers', name: 'Crispy Chicken Burger', price: 329, veg: false, photo: '1606755962773-d324e0a13086',
    description: 'Buttermilk-fried chicken, slaw, chilli-honey glaze.',
    details: 'Chicken thigh brined in buttermilk, fried crisp, brushed with chilli honey and finished with crunchy slaw.' },
  { id: 'cheese-melt', category: 'burgers', name: 'Cheese Melt Burger', price: 359, veg: false, photo: '1571091718767-18b5b1457add',
    description: 'Juicy patty under a blanket of molten cheese, fresh greens.',
    details: 'A thick grilled patty, melted cheese, lettuce, tomato and red onion on a soft toasted bun.' },
  // Pasta
  { id: 'creamy-carbonara', category: 'pasta', name: 'Creamy Carbonara', price: 379, veg: false, bestseller: true, photo: '1612874742237-6526221588e3',
    description: 'Spaghetti, egg-yolk cream, parmesan, cracked black pepper.',
    details: 'Spaghetti tossed off the heat with egg yolk, parmesan and pasta water into a glossy sauce, finished with plenty of black pepper.' },
  { id: 'alfredo-penne', category: 'pasta', name: 'Alfredo Penne', price: 339, veg: true, photo: '1555949258-eb67b1ef0ceb',
    description: 'Penne in a velvety butter-parmesan sauce.',
    details: 'Penne in a rich butter, cream and parmesan sauce with a touch of nutmeg and fresh herbs.' },
  { id: 'basil-pesto', category: 'pasta', name: 'Basil Pesto Pasta', price: 349, veg: true, photo: '1473093295043-cdd812d0e601',
    description: 'Fresh basil pesto, toasted nuts, parmesan shavings.',
    details: 'Pasta coated in pesto made from fresh basil, garlic, olive oil and parmesan, finished with toasted nuts.' },
  { id: 'arrabbiata', category: 'pasta', name: 'Penne Arrabbiata', price: 319, veg: true, photo: '1621996346565-e3dbc646d9a9',
    description: 'Fiery tomato sauce, garlic, chilli, fresh parsley.',
    details: 'Penne in a slow-cooked tomato sauce with garlic and chilli — simple, bright and properly spicy.' },
  // Mojitos
  { id: 'classic-mojito', category: 'mojitos', name: 'Classic Mint Mojito', price: 199, veg: true, bestseller: true, photo: '1513558161293-cdaf765ed2fd',
    description: 'Fresh mint, lime, crushed ice, soda.',
    details: 'Mint and lime muddled to order, sugar, crushed ice and a long pour of soda. Non-alcoholic.' },
  { id: 'lemon-ginger-mojito', category: 'mojitos', name: 'Lemon Ginger Mojito', price: 219, veg: true, photo: '1546171753-97d7676e4602',
    description: 'Zesty lemon, ginger, mint and soda.',
    details: 'Lemon wedges and fresh ginger muddled with mint, topped with soda over ice. Non-alcoholic.' },
  { id: 'green-apple-mojito', category: 'mojitos', name: 'Green Apple Mojito', price: 229, veg: true, photo: '1551538827-9c037cb4f32a',
    description: 'Crisp green apple, mint, lime, sparkling soda.',
    details: 'Green apple, mint and lime with sparkling soda — sharp and refreshing. Non-alcoholic.' },
  { id: 'berry-mojito', category: 'mojitos', name: 'Berry Rosemary Mojito', price: 239, veg: true, photo: '1609951651556-5334e2706168',
    description: 'Mixed berries, rosemary, lime, soda.',
    details: 'Crushed berries, a sprig of rosemary and lime, lengthened with soda. Non-alcoholic.' },
  // Milkshakes
  { id: 'cookies-cream', category: 'milkshakes', name: 'Cookies & Cream Shake', price: 249, veg: true, bestseller: true, photo: '1572490122747-3968b75cc699',
    description: 'Crushed cookies, vanilla ice cream, whipped cream.',
    details: 'Vanilla ice cream blended thick with crushed chocolate cookies and topped with whipped cream.' },
  { id: 'strawberry-shake', category: 'milkshakes', name: 'Fresh Strawberry Shake', price: 239, veg: true, photo: '1579954115545-a95591f28bfc',
    description: 'Real strawberries blended with cold milk and ice cream.',
    details: 'Fresh strawberries, cold milk and vanilla ice cream — no artificial syrup.' },
  { id: 'triple-chocolate', category: 'milkshakes', name: 'Triple Chocolate Shake', price: 269, veg: true, photo: '1577805947697-89e18249d767',
    description: 'Dark chocolate, cocoa, chocolate ice cream.',
    details: 'Three layers of chocolate: melted dark chocolate, cocoa and chocolate ice cream, blended thick.' },
  { id: 'freakshake', category: 'milkshakes', name: 'Loaded Freakshake', price: 299, veg: true, photo: '1541658016709-82535e94bc69',
    description: 'Over-the-top shake with sweets, sauce and cream.',
    details: 'A thick shake crowned with whipped cream, sauce drizzle and sweet toppings. Built to share (or not).' },
  // Starters
  { id: 'bruschetta', category: 'starters', name: 'Tomato Bruschetta', price: 229, veg: true, bestseller: true, photo: '1572695157366-5e585ab2b69f',
    description: 'Grilled sourdough, marinated tomatoes, basil, olive oil.',
    details: 'Sourdough grilled and rubbed with garlic, topped with marinated tomatoes, basil and good olive oil.' },
  { id: 'loaded-nachos', category: 'starters', name: 'Loaded Nachos', price: 279, veg: false, photo: '1513456852971-30c0b8199d4d',
    description: 'Tortilla chips, spiced mince, cheese sauce, jalapeños.',
    details: 'Crisp tortilla chips layered with spiced mince, cheese sauce, fresh salsa, jalapeños and a cool drizzle of sour cream.' },
  { id: 'chicken-wings', category: 'starters', name: 'Spicy Chicken Wings', price: 319, veg: false, photo: '1600555379765-f82335a7b1b0',
    description: 'Glazed wings with a smoky chilli finish.',
    details: 'Wings marinated overnight, roasted until sticky and glazed with a smoky chilli sauce.' },
  { id: 'herbed-meatballs', category: 'starters', name: 'Herbed Meatballs', price: 299, veg: false, photo: '1529042410759-befb1204b468',
    description: 'Tender meatballs, herbs, fresh greens.',
    details: 'Hand-rolled meatballs seasoned with herbs, browned and served with fresh greens.' },
  // Pizza
  { id: 'margherita', category: 'pizza', name: 'Classic Margherita', price: 349, veg: true, bestseller: true, photo: '1574071318508-1cdbab80d002',
    description: 'Tomato, fresh mozzarella, basil, olive oil.',
    details: 'A blistered base with bright tomato sauce, fresh mozzarella, basil leaves and a drizzle of olive oil.' },
  { id: 'pepperoni', category: 'pizza', name: 'Pepperoni Pizza', price: 429, veg: false, photo: '1628840042765-356cda07504e',
    description: 'Crisp-cupped pepperoni, mozzarella, oregano.',
    details: 'Plenty of pepperoni that crisps into little cups, over mozzarella and tomato sauce.' },
  { id: 'garden-pizza', category: 'pizza', name: 'Garden Veg Pizza', price: 379, veg: true, photo: '1565299624946-b28f40a0ae38',
    description: 'Peppers, olives, onions, tomato, mozzarella.',
    details: 'Colourful peppers, olives, red onion and tomatoes on mozzarella and house tomato sauce.' },
  { id: 'basil-tomato', category: 'pizza', name: 'Basil & Tomato Pizza', price: 369, veg: true, photo: '1585238342024-78d387f4a707',
    description: 'Fresh tomato slices, torn basil, garlic oil.',
    details: 'Thin crust with sliced fresh tomatoes, torn basil and garlic-infused oil.' },
  // Fries
  { id: 'classic-fries', category: 'fries', name: 'Classic Salted Fries', price: 149, veg: true, bestseller: true, photo: '1630384060421-cb20d0e0649d',
    description: 'Double-cooked, crisp, sea salt.',
    details: 'Potatoes cut in-house and cooked twice for a crisp shell and fluffy centre, finished with sea salt.' },
  { id: 'peri-peri-fries', category: 'fries', name: 'Peri Peri Fries', price: 169, veg: true, photo: '1541592106381-b31e9677c0e5',
    description: 'Tossed in smoky peri peri spice.',
    details: 'Our classic fries tossed in a smoky, tangy peri peri seasoning.' },
  { id: 'cheese-fries', category: 'fries', name: 'Loaded Cheese Fries', price: 219, veg: true, photo: '1573080496219-bb080dd4f877',
    description: 'Fries smothered in cheese sauce and herbs.',
    details: 'Crisp fries loaded with warm cheese sauce, herbs and a pinch of chilli.' },
  { id: 'parmesan-fries', category: 'fries', name: 'Herb Parmesan Fries', price: 199, veg: true, photo: '1576107232684-1279f390859f',
    description: 'Parmesan, garlic, fresh herbs.',
    details: 'Fries tossed with grated parmesan, garlic and chopped fresh herbs.' },
  // Sandwiches
  { id: 'club-sandwich', category: 'sandwiches', name: 'Classic Club Sandwich', price: 299, veg: false, bestseller: true, photo: '1553909489-cd47e0907980',
    description: 'Triple-decker with chicken, egg, lettuce, tomato.',
    details: 'Three layers of toasted bread with grilled chicken, egg, lettuce, tomato and mayo.' },
  { id: 'grilled-cheese', category: 'sandwiches', name: 'Grilled Cheese Toastie', price: 229, veg: true, photo: '1528735602780-2552fd46c7af',
    description: 'Golden pressed bread, melting cheese blend.',
    details: 'Buttered bread pressed until golden around a blend of melting cheeses.' },
  { id: 'chicken-pesto', category: 'sandwiches', name: 'Chicken Pesto Sandwich', price: 289, veg: false, photo: '1539252554453-80ab65ce3586',
    description: 'Grilled chicken, pesto, fresh greens.',
    details: 'Grilled chicken with basil pesto, greens and tomato on toasted bread.' },
  { id: 'deli-sandwich', category: 'sandwiches', name: 'Smoked Chicken Deli', price: 279, veg: false, photo: '1567234669003-dce7a7a88821',
    description: 'Smoked chicken, crisp veg, house sauce.',
    details: 'Sliced smoked chicken stacked with crisp vegetables and our house sauce.' },
]

/** The four hero dishes for "Our Specialities". */
export const specialities = [
  { itemId: 'signature-burger', label: 'Signature Burger', tag: 'House favourite' },
  { itemId: 'creamy-carbonara', label: 'Creamy Pasta', tag: 'Made to order' },
  { itemId: 'classic-mojito', label: 'Fresh Mojito', tag: 'Muddled fresh' },
  { itemId: 'cookies-cream', label: 'Premium Milkshake', tag: 'Thick & cold' },
] as const

export const getItem = (id: string) => menu.find((m) => m.id === id)!

export type ProductCategory = 'Grocery' | 'Snacks' | 'Beverages' | 'Personal care' | 'Household';

export interface Product {
  id: string;
  name: string;
  size: string;
  price: number;
  category: ProductCategory;
  color: string;
  accent: string;
  shape: 'bag' | 'bottle' | 'box' | 'pouch' | 'jar' | 'bar';
  shortName: string;
}

export const products: Product[] = [
  { id: 'rice', name: 'Premium Rice', size: '1 kg', price: 70, category: 'Grocery', color: '#f1d994', accent: '#a76b36', shape: 'bag', shortName: 'Rice' },
  { id: 'flour', name: 'Wheat Flour', size: '1 kg', price: 52, category: 'Grocery', color: '#e8b764', accent: '#a4552b', shape: 'bag', shortName: 'Wheat flour' },
  { id: 'sugar', name: 'Fine Sugar', size: '1 kg', price: 48, category: 'Grocery', color: '#fff0bd', accent: '#d09c35', shape: 'bag', shortName: 'Sugar' },
  { id: 'salt', name: 'Iodised Salt', size: '1 kg', price: 24, category: 'Grocery', color: '#d7e8ee', accent: '#397890', shape: 'bag', shortName: 'Salt' },
  { id: 'oil', name: 'Sunflower Oil', size: '1 L', price: 148, category: 'Grocery', color: '#f4c43d', accent: '#278248', shape: 'bottle', shortName: 'Cooking oil' },
  { id: 'tea', name: 'Tea Powder', size: '250 g', price: 112, category: 'Grocery', color: '#3e3328', accent: '#d49b4a', shape: 'pouch', shortName: 'Tea' },
  { id: 'coffee', name: 'Filter Coffee', size: '100 g', price: 96, category: 'Grocery', color: '#664833', accent: '#e2bb79', shape: 'jar', shortName: 'Coffee' },
  { id: 'biscuits', name: 'Butter Biscuits', size: '150 g', price: 30, category: 'Snacks', color: '#e9b644', accent: '#8a4c24', shape: 'box', shortName: 'Biscuits' },
  { id: 'chips', name: 'Potato Chips', size: '60 g', price: 20, category: 'Snacks', color: '#e5a71c', accent: '#b83423', shape: 'pouch', shortName: 'Potato chips' },
  { id: 'noodles', name: 'Instant Noodles', size: '70 g', price: 15, category: 'Snacks', color: '#edca38', accent: '#c83f25', shape: 'box', shortName: 'Noodles' },
  { id: 'chocolate', name: 'Dark Chocolate', size: '45 g', price: 40, category: 'Snacks', color: '#583422', accent: '#dfb376', shape: 'bar', shortName: 'Chocolate' },
  { id: 'soda', name: 'Cola', size: '500 ml', price: 40, category: 'Beverages', color: '#632927', accent: '#e3b951', shape: 'bottle', shortName: 'Soft drink' },
  { id: 'juice', name: 'Mango Juice', size: '1 L', price: 110, category: 'Beverages', color: '#ed962f', accent: '#f5d477', shape: 'box', shortName: 'Fruit juice' },
  { id: 'soap', name: 'Neem Bath Soap', size: '125 g', price: 35, category: 'Personal care', color: '#82ae70', accent: '#edf2d1', shape: 'box', shortName: 'Bathing soap' },
  { id: 'shampoo', name: 'Daily Care Shampoo', size: '180 ml', price: 125, category: 'Personal care', color: '#3d77a2', accent: '#cae7ed', shape: 'bottle', shortName: 'Shampoo' },
  { id: 'toothpaste', name: 'Mint Toothpaste', size: '150 g', price: 88, category: 'Personal care', color: '#529c92', accent: '#f4f3dc', shape: 'box', shortName: 'Toothpaste' },
  { id: 'detergent', name: 'Fresh Wash Powder', size: '1 kg', price: 105, category: 'Household', color: '#4f83b6', accent: '#f5d64f', shape: 'pouch', shortName: 'Detergent' },
  { id: 'dishwash', name: 'Lemon Dishwash', size: '500 ml', price: 75, category: 'Household', color: '#6fba58', accent: '#f2d13d', shape: 'bottle', shortName: 'Dishwashing liquid' },
  { id: 'handwash', name: 'Gentle Handwash', size: '250 ml', price: 82, category: 'Household', color: '#db8a9e', accent: '#f3e7d2', shape: 'bottle', shortName: 'Handwash' },
  { id: 'powder', name: 'Herbal Bath Powder', size: '100 g', price: 65, category: 'Personal care', color: '#d8b576', accent: '#698454', shape: 'jar', shortName: 'Bath powder' },
];

export const categoryZones = [
  { id: 'grocery', title: 'Grocery essentials', subtitle: 'Everyday pantry favourites', category: 'Grocery', icon: '🌾', x: 90 },
  { id: 'snacks', title: 'Snacks & drinks', subtitle: 'A little treat for later', category: 'Snacks', icon: '🍪', x: 675 },
  { id: 'home', title: 'Home & personal care', subtitle: 'Good things for every day', category: 'Household', icon: '🧼', x: 1260 },
] as const;

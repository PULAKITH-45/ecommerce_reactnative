export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 2999,
    image: 'https://picsum.photos/id/3/300/300',
    category: 'Electronics',
    description: 'High quality wireless headphones with noise cancellation.',
  },
  {
    id: '2',
    name: 'Running Shoes',
    price: 1499,
    image: 'https://picsum.photos/id/21/300/300',
    category: 'Fashion',
    description: 'Lightweight and comfortable running shoes.',
  },
  {
    id: '3',
    name: 'Yoga Mat',
    price: 799,
    image: 'https://picsum.photos/id/42/300/300',
    category: 'Sports',
    description: 'Non-slip yoga mat for all types of exercises.',
  },
  {
    id: '4',
    name: 'Smart Watch',
    price: 4999,
    image: 'https://picsum.photos/id/60/300/300',
    category: 'Electronics',
    description: 'Feature packed smart watch with health tracking.',
  },
  {
    id: '5',
    name: 'Backpack',
    price: 1299,
    image: 'https://picsum.photos/id/96/300/300',
    category: 'Fashion',
    description: 'Durable and spacious backpack for daily use.',
  },
  {
    id: '6',
    name: 'Water Bottle',
    price: 499,
    image: 'https://picsum.photos/id/102/300/300',
    category: 'Sports',
    description: 'Insulated water bottle keeps drinks cold for 24 hours.',
  },
];
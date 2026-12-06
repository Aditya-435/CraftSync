import type { CreateProductInput } from '../validators/product.validator';

type SeedProduct = CreateProductInput & { quantity: number };

export const seedProducts: SeedProduct[] = [
  {
    name: 'Aurora Wireless Headphones',
    description: 'Over-ear noise-cancelling headphones with 40-hour battery life and USB-C fast charging.',
    sku: 'ELE-AWH-1001',
    price: 149.99,
    quantity: 4,
    category: 'Electronics'
  },
  {
    name: 'Samsung Galaxy Tab S9',
    description: 'Premium Android tablet with AMOLED display and S Pen support.',
    sku: 'ELE-TAB-1002',
    price: 699.99,
    quantity: 18,
    category: 'Electronics'
  },
  {
    name: 'Logitech MX Master 3S',
    description: 'Wireless ergonomic mouse with customizable buttons and precision tracking.',
    sku: 'ELE-MOU-1003',
    price: 99.99,
    quantity: 65,
    category: 'Electronics'
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB mechanical keyboard with tactile switches and customizable lighting.',
    sku: 'ELE-KEY-1004',
    price: 89.99,
    quantity: 30,
    category: 'Electronics'
  },
  {
    name: 'Dell UltraSharp 27 Monitor',
    description: '27-inch 4K monitor with IPS panel and accurate color reproduction.',
    sku: 'ELE-MON-1005',
    price: 429.99,
    quantity: 12,
    category: 'Electronics'
  },
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Comfortable regular-fit cotton t-shirt suitable for everyday wear.',
    sku: 'CLO-TSH-2001',
    price: 19.99,
    quantity: 100,
    category: 'Clothing'
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Modern slim-fit denim jeans made from stretchable premium fabric.',
    sku: 'CLO-JEA-2002',
    price: 49.99,
    quantity: 55,
    category: 'Clothing'
  },
  {
    name: 'Urban Leather Jacket',
    description: 'Stylish faux leather jacket with zip closure and multiple pockets.',
    sku: 'CLO-JAC-2003',
    price: 129.99,
    quantity: 20,
    category: 'Clothing'
  },
  {
    name: 'Running Sports Shoes',
    description: 'Lightweight running shoes with cushioned soles and breathable mesh.',
    sku: 'CLO-SHO-2004',
    price: 79.99,
    quantity: 5,
    category: 'Clothing'
  },
  {
    name: 'Premium Hoodie',
    description: 'Soft fleece-lined hoodie with adjustable drawstrings and front pocket.',
    sku: 'CLO-HOO-2005',
    price: 39.99,
    quantity: 4,
    category: 'Clothing'
  },
  {
    name: 'Organic Basmati Rice',
    description: 'Premium long-grain organic basmati rice suitable for everyday cooking.',
    sku: 'GRO-RIC-3001',
    price: 12.99,
    quantity: 15,
    category: 'Grocery'
  },
  {
    name: 'Extra Virgin Olive Oil',
    description: 'Cold-pressed extra virgin olive oil suitable for cooking and salads.',
    sku: 'GRO-OIL-3002',
    price: 15.49,
    quantity: 45,
    category: 'Grocery'
  },
  {
    name: 'Almond Butter',
    description: 'Natural almond butter made from roasted almonds without added preservatives.',
    sku: 'GRO-BUT-3003',
    price: 9.99,
    quantity: 6,
    category: 'Grocery'
  },
  {
    name: 'Organic Green Tea',
    description: 'Refreshing organic green tea leaves packed for daily consumption.',
    sku: 'GRO-TEA-3004',
    price: 7.99,
    quantity: 5,
    category: 'Grocery'
  },
  {
    name: 'Whole Wheat Pasta',
    description: 'High-fiber whole wheat pasta made from quality durum wheat.',
    sku: 'GRO-PAS-3005',
    price: 4.99,
    quantity: 120,
    category: 'Grocery'
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Adjustable office chair with lumbar support and breathable mesh back.',
    sku: 'FUR-CHA-4001',
    price: 249.99,
    quantity: 2,
    category: 'Furniture'
  },
  {
    name: 'Minimalist Study Desk',
    description: 'Modern wooden study desk with spacious surface and sturdy metal legs.',
    sku: 'FUR-DES-4002',
    price: 189.99,
    quantity: 10,
    category: 'Furniture'
  },
  {
    name: 'LED Table Lamp',
    description: 'Adjustable LED desk lamp with touch controls and multiple brightness levels.',
    sku: 'HOM-LAM-5001',
    price: 34.99,
    quantity: 12,
    category: 'Home Decor'
  },
  {
    name: 'Ceramic Coffee Mug',
    description: 'Minimalist ceramic coffee mug with a comfortable handle and 350ml capacity.',
    sku: 'HOM-MUG-5002',
    price: 12.99,
    quantity: 90,
    category: 'Home Decor'
  },
  {
    name: 'Wall Clock',
    description: 'Modern silent wall clock with a minimalist design and quartz movement.',
    sku: 'HOM-CLO-5003',
    price: 24.99,
    quantity: 32,
    category: 'Home Decor'
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated stainless steel bottle that keeps beverages hot or cold for hours.',
    sku: 'ACC-BOT-6001',
    price: 22.99,
    quantity: 2,
    category: 'Accessories'
  },
  {
    name: 'Travel Backpack',
    description: 'Water-resistant backpack with laptop compartment and multiple storage pockets.',
    sku: 'ACC-BAG-6002',
    price: 59.99,
    quantity: 4,
    category: 'Accessories'
  },
  {
    name: 'Polarized Sunglasses',
    description: 'UV400 polarized sunglasses with lightweight frames for outdoor use.',
    sku: 'ACC-SUN-6003',
    price: 44.99,
    quantity: 28,
    category: 'Accessories'
  },
  {
    name: 'Fitness Smart Watch',
    description: 'Smartwatch with heart-rate monitoring, activity tracking and smartphone notifications.',
    sku: 'ELE-WAT-1006',
    price: 119.99,
    quantity: 5,
    category: 'Electronics'
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Compact wireless speaker with deep bass, waterproof design and 12-hour battery life.',
    sku: 'ELE-SPK-1007',
    price: 69.99,
    quantity: 36,
    category: 'Electronics'
  }
];

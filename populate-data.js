const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    product_id: 'PROD-001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    brand: 'TechBrand',
    attributes: { color: 'Black', wireless: true, battery_life: '20 hours', price: 99.99, weight: '250g' },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-002',
    name: 'Gaming Laptop',
    category: 'Electronics',
    brand: 'GameTech',
    attributes: { screen_size: '15.6 inch', ram: '16GB', storage: '512GB SSD', price: 1299.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-003',
    name: 'Cotton T-Shirt',
    category: 'Clothing',
    brand: 'FashionCo',
    attributes: { material: '100% Cotton', sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Black', 'Blue'], price: 19.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-004',
    name: 'Running Shoes',
    category: 'Clothing',
    brand: 'SportWear',
    attributes: { type: 'Running', sizes: [7, 8, 9, 10, 11], color: 'Blue', price: 89.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-005',
    name: 'Office Chair',
    category: 'Furniture',
    brand: 'ComfortSeating',
    attributes: { material: 'Leather', adjustable: true, color: 'Black', price: 249.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-006',
    name: 'JavaScript Guide',
    category: 'Books',
    brand: 'TechBooks',
    attributes: { pages: 450, format: 'Paperback', isbn: '978-1234567890', price: 39.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-007',
    name: 'Smartphone',
    category: 'Electronics',
    brand: 'MobileTech',
    attributes: { screen_size: '6.1 inch', storage: '128GB', camera: '12MP', price: 699.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-008',
    name: 'Winter Jacket',
    category: 'Clothing',
    brand: 'WarmWear',
    attributes: { material: 'Down', waterproof: true, sizes: ['S', 'M', 'L'], price: 149.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-009',
    name: 'Garden Tool Set',
    category: 'Garden',
    brand: 'GreenThumb',
    attributes: { pieces: 5, material: 'Steel', includes: ['Shovel', 'Rake', 'Hoe'], price: 79.99 },
    created_at: new Date().toISOString()
  },
  {
    product_id: 'PROD-010',
    name: 'Cooking Pot',
    category: 'Kitchen',
    brand: 'ChefWare',
    attributes: { material: 'Stainless Steel', capacity: '3L', dishwasher_safe: true, price: 49.99 },
    created_at: new Date().toISOString()
  }
];

async function populateData() {
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: 'Products110420251712',
        Item: product
      }));
      console.log(`Inserted product: ${product.product_id}`);
    }
    console.log('Sample data inserted successfully!');
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

populateData();

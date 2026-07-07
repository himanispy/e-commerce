import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const categories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Smart gadgets and laptops',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trend apparel and clothes',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8'
  },
  {
    name: 'Beauty',
    slug: 'beauty',
    description: 'Skin care and makeups',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9'
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Decor and furniture items',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85'
  },
  // { name: 'Electronics', slug: 'electronics', description: 'Smart gadgets and laptops' },
  // { name: 'Fashion', slug: 'fashion', description: 'Trend apparel and clothes' },
  // { name: 'Beauty', slug: 'beauty', description: 'Skin care and makeups' },
  // { name: 'Home & Living', slug: 'home-living', description: 'Decor and furniture items' }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopsphere');

    // Clear Existing
    await Category.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Collections cleared');

    // Create Categories
    const createdCats = await Category.insertMany(categories);
    const electronicsId = createdCats[0]._id;
    const fashionId = createdCats[1]._id;
    const beautyId = createdCats[2]._id;
    const homeId = createdCats[3]._id;

    // Create Admin and Customer Users
    const adminUser = await User.create({
      name: 'ShopSphere Admin',
      email: 'admin@shopsphere.com',
      password: 'adminpassword123',
      role: 'admin'
    });

    const retailerUser = await User.create({
      name: 'Sphere Retailer',
      email: 'retailer@shopsphere.com',
      password: 'password123',
      role: 'retailer'
    });

    const customerUser = await User.create({
      name: 'John Doe',
      email: 'john@gmail.com',
      password: 'password123',
      role: 'customer',
      addresses: [{
        street: '128 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true
      }]
    });

    // Create Mock Products
    const products = [
      {
        title: 'SphereBook Pro 14',
        description: 'Ultra slim high-end performance laptop with neural processing engines.',
        price: 1299,
        discountPrice: 1199,
        images: ['https://images.unsplash.com/photo-1496181130204-755241524eab'],
        category: electronicsId,
        brand: 'SphereTech',
        variants: [
          { size: '16GB/512GB', color: 'Space Gray', sku: 'SPB-16-512-SG', stock: 15 },
          { size: '32GB/1TB', color: 'Silver', sku: 'SPB-32-1-SL', stock: 8 }
        ],
        specifications: [
          { key: 'Processor', value: 'Neural M3 Octa-Core' },
          { key: 'Display', value: '14.2 inch Liquid Retina' }
        ],
        ratings: 4.8,
        numReviews: 25,
        isBestSeller: true,
        isNewArrival: true
      },

      {
        title: 'iPhone 15 Pro Max',
        description: 'Apple flagship smartphone with titanium design and advanced cameras.',
        price: 1199,
        images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'],
        category: electronicsId,
        brand: 'Apple',
        variants: [
          { size: '256GB', color: 'Natural Titanium', sku: 'IP15P-256', stock: 20 }
        ],
        specifications: [
          { key: 'Display', value: '6.7 inch OLED' },
          { key: 'Chip', value: 'A17 Pro' }
        ],
        ratings: 4.9,
        numReviews: 50,
        isBestSeller: true,
        isNewArrival: true
      },

      {
        title: 'Sony WH-1000XM5',
        description: 'Industry-leading noise cancelling wireless headphones.',
        price: 399,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
        category: electronicsId,
        brand: 'Sony',
        variants: [
          { size: 'Standard', color: 'Black', sku: 'SONY-XM5-BLK', stock: 35 }
        ],
        specifications: [
          { key: 'Battery', value: '30 Hours' },
          { key: 'Connectivity', value: 'Bluetooth 5.3' }
        ],
        ratings: 4.8,
        numReviews: 41,
        isBestSeller: true
      },

      {
        title: 'Samsung Galaxy S25 Ultra',
        description: 'Premium Android flagship with AI-powered camera system.',
        price: 1099,
        images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf'],
        category: electronicsId,
        brand: 'Samsung',
        variants: [
          { size: '512GB', color: 'Titanium Black', sku: 'S25U-512', stock: 12 }
        ],
        specifications: [
          { key: 'Display', value: '6.8 inch AMOLED' },
          { key: 'Camera', value: '200MP' }
        ],
        ratings: 4.7,
        numReviews: 32,
        isNewArrival: true
      },

      {
        title: 'Nike Air Max 270',
        description: 'Comfortable lifestyle shoes with iconic Air cushioning.',
        price: 149,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
        category: fashionId,
        brand: 'Nike',
        variants: [
          { size: '8', color: 'White', sku: 'NIKE270-8', stock: 20 },
          { size: '9', color: 'Black', sku: 'NIKE270-9', stock: 25 }
        ],
        specifications: [
          { key: 'Material', value: 'Mesh Upper' },
          { key: 'Type', value: 'Running Shoes' }
        ],
        ratings: 4.6,
        numReviews: 67,
        isBestSeller: true
      },

      {
        title: 'Levis Slim Fit Jeans',
        description: 'Premium denim jeans for everyday wear.',
        price: 79,
        images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246'],
        category: fashionId,
        brand: 'Levis',
        variants: [
          { size: '32', color: 'Blue', sku: 'LEVIS-32', stock: 40 }
        ],
        specifications: [
          { key: 'Material', value: '100% Cotton' },
          { key: 'Fit', value: 'Slim Fit' }
        ],
        ratings: 4.4,
        numReviews: 22,
        isNewArrival: true
      },

      {
        title: 'Lakme Vitamin C Serum',
        description: 'Brightening serum for glowing and healthy skin.',
        price: 25,
        images: ['https://images.unsplash.com/photo-1556228578-8c89e6adf883'],
        category: beautyId,
        brand: 'Lakme',
        variants: [
          { size: '30ml', color: 'Standard', sku: 'LAKME-VC-30', stock: 60 }
        ],
        specifications: [
          { key: 'Type', value: 'Face Serum' },
          { key: 'Skin Type', value: 'All Skin Types' }
        ],
        ratings: 4.5,
        numReviews: 35,
        isBestSeller: true
      },

      {
        title: 'Minimalist Niacinamide Serum',
        description: 'Reduces acne marks and controls oil production.',
        price: 19,
        images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be'],
        category: beautyId,
        brand: 'Minimalist',
        variants: [
          { size: '30ml', color: 'Standard', sku: 'MIN-NIA-30', stock: 45 }
        ],
        specifications: [
          { key: 'Ingredient', value: 'Niacinamide 10%' },
          { key: 'Skin Type', value: 'Oily Skin' }
        ],
        ratings: 4.6,
        numReviews: 28,
        isNewArrival: true
      },

      {
        title: 'Modern Wooden Coffee Table',
        description: 'Elegant wooden coffee table for modern living rooms.',
        price: 199,
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85'],
        category: homeId,
        brand: 'HomeCraft',
        variants: [
          { size: 'Medium', color: 'Walnut', sku: 'TABLE-WALNUT', stock: 10 }
        ],
        specifications: [
          { key: 'Material', value: 'Solid Wood' },
          { key: 'Shape', value: 'Rectangle' }
        ],
        ratings: 4.3,
        numReviews: 15
      },

      {
        title: 'Luxury Floor Lamp',
        description: 'Premium floor lamp with warm ambient lighting.',
        price: 89,
        images: ['https://images.unsplash.com/photo-1519710164239-da123dc03ef4'],
        category: homeId,
        brand: 'BrightHome',
        variants: [
          { size: 'Standard', color: 'Gold', sku: 'LAMP-GOLD', stock: 18 }
        ],
        specifications: [
          { key: 'Power', value: '20W LED' },
          { key: 'Height', value: '5 Feet' }
        ],
        ratings: 4.4,
        numReviews: 12,
        isNewArrival: true
      },

      {

        title: 'SphereBook Pro 14',
        description: 'Ultra slim high-end performance laptop with neural processing engines.',
        price: 1299,
        discountPrice: 1399,
        images: ['https://images.unsplash.com/photo-1496181130204-755241524eab'],
        category: electronicsId,
        brand: 'SphereTech',
        variants: [
          { size: '16GB/512GB', color: 'Space Gray', sku: 'SPB-16-512-SG', stock: 15 },
          { size: '32GB/1TB', color: 'Silver', sku: 'SPB-32-1-SL', stock: 8 }
        ],
        specifications: [
          { key: 'Processor', value: 'Neural M3 Octa-Core' },
          { key: 'Display', value: '14.2 inch Liquid Retina' }
        ],
        ratings: 4.8,
        numReviews: 2,
        isBestSeller: true,
        isNewArrival: true
      },
      {
        title: 'Noise Cancelling Headphones X',
        description: 'Wireless Bluetooth headphones with active audio cancellations and smart bass boost.',
        price: 249,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
        category: electronicsId,
        brand: 'SonicSphere',
        variants: [
          { size: 'Standard', color: 'Matte Black', sku: 'NCHX-BLK', stock: 40 },
          { size: 'Standard', color: 'Arctic White', sku: 'NCHX-WHT', stock: 20 }
        ],
        specifications: [
          { key: 'Connectivity', value: 'Bluetooth 5.2' },
          { key: 'Battery', value: 'Up to 30 hours' }
        ],
        ratings: 4.5,
        numReviews: 1,
        isBestSeller: true,
        isNewArrival: false
      },
      {
        title: 'Classic Wool Trenchcoat',
        description: 'Double-breasted vintage wool trenchcoat for cold autumns and formal dinners.',
        price: 189,
        images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea'],
        category: fashionId,
        brand: 'AuraThreads',
        variants: [
          { size: 'M', color: 'Camel', sku: 'CWT-CAM-M', stock: 25 },
          { size: 'L', color: 'Camel', sku: 'CWT-CAM-L', stock: 18 }
        ],
        specifications: [
          { key: 'Material', value: '80% Wool, 20% Polyester' },
          { key: 'Fit', value: 'Regular Fit' }
        ],
        ratings: 4.2,
        numReviews: 1,
        isBestSeller: false,
        isNewArrival: true
      }
    ];

    await Product.insertMany(products);
    console.log('Mock products seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();

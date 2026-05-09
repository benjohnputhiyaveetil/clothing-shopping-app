require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Testimonial = require('./models/Testimonial');
const Admin = require('./models/Admin');

const UNSPLASH = {
  saree1: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
  saree2: 'https://images.unsplash.com/photo-1591130222376-5bdff5667b8b?w=600&q=80',
  kurti1: 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=600&q=80',
  kurti2: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80',
  lehenga1: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80',
  lehenga2: 'https://images.unsplash.com/photo-1600490036275-65959da78c9a?w=600&q=80',
  suit1: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80',
  suit2: 'https://images.unsplash.com/photo-1575450816668-2d09a2abc19b?w=600&q=80',
  gown: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=600&q=80',
  mens: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
};

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Clear existing
  await Promise.all([
    Product.deleteMany(),
    Category.deleteMany(),
    Testimonial.deleteMany(),
    Admin.deleteMany(),
  ]);

  // Admin
  await Admin.create({ name: 'Suthali Admin', email: 'admin@suthaliexport.com', password: 'Admin@1234', role: 'superadmin' });
  console.log('✅ Admin created — email: admin@suthaliexport.com | password: Admin@1234');

  // Categories
  await Category.insertMany([
    { name: 'Sarees', slug: 'sarees', image: UNSPLASH.saree1, description: 'Silk, Georgette, Cotton, Chiffon Sarees', subcategories: ['Silk Sarees', 'Georgette Sarees', 'Cotton Sarees', 'Designer Sarees', 'Wedding Sarees'], sortOrder: 1 },
    { name: 'Kurtis', slug: 'kurtis', image: UNSPLASH.kurti1, description: 'Designer, Party, Cotton Kurtis', subcategories: ['Designer Kurtis', 'Anarkali Kurtis', 'Cotton Kurtis', 'Party Wear'], sortOrder: 2 },
    { name: 'Lehengas', slug: 'lehenga', image: UNSPLASH.lehenga1, description: 'Bridal, Party Wear, Kids Lehengas', subcategories: ['Bridal Lehenga', 'Party Lehenga', 'Kids Lehenga'], sortOrder: 3 },
    { name: 'Salwar Suits', slug: 'suits', image: UNSPLASH.suit1, description: 'Anarkali, Straight Cut, Palazzo Suits', subcategories: ['Anarkali Suits', 'Palazzo Suits', 'Pashmina Suits', 'Cotton Suits'], sortOrder: 4 },
    { name: 'Gowns', slug: 'gowns', image: UNSPLASH.gown, description: 'Designer and Party Wear Gowns', subcategories: ['Designer Gowns', 'Party Wear Gowns'], sortOrder: 5 },
    { name: "Men's Wear", slug: 'mens', image: UNSPLASH.mens, description: 'Kurta, Sherwani, Designer Sets', subcategories: ['Designer Kurtas', 'Sherwani', 'Koti Set'], sortOrder: 6 },
  ]);

  // Products
  await Product.insertMany([
    { name: 'Banarasi Silk Saree', category: 'sarees', subcategory: 'Silk Sarees', description: 'Exquisite handwoven Banarasi silk saree with zari work, perfect for weddings and festivals.', fabric: 'Pure Banarasi Silk', price: 1499, priceUSD: 18, moq: 10, images: ['/images/saree.png'], badge: 'New', tags: ['silk', 'banarasi', 'wedding', 'zari'], isFeatured: true, stock: 200 },
    { name: 'Georgette Designer Saree', category: 'sarees', subcategory: 'Georgette Sarees', description: 'Light georgette saree with embroidered border, ideal for parties and office wear.', fabric: 'Georgette', price: 899, priceUSD: 11, moq: 10, images: ['/images/saree.png'], badge: 'Trending', tags: ['georgette', 'designer', 'party'], isFeatured: true, stock: 300 },
    { name: 'Printed Cotton Saree', category: 'sarees', subcategory: 'Cotton Sarees', description: 'Comfortable and vibrant cotton saree with digital print design.', fabric: 'Cotton', price: 599, priceUSD: 7.5, moq: 20, images: ['/images/saree.png'], tags: ['cotton', 'casual', 'printed'], stock: 500 },
    { name: 'Designer Anarkali Kurti', category: 'kurtis', subcategory: 'Anarkali Kurtis', description: 'Long flared Anarkali kurti with intricate embroidery and mirror work.', fabric: 'Rayon', price: 799, priceUSD: 9.5, moq: 12, images: ['https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=600&q=80'], badge: 'Trending', tags: ['anarkali', 'embroidery', 'festive'], isFeatured: true, stock: 250 },
    { name: 'Kurti with Palazzo Set', category: 'kurtis', subcategory: 'Palazzo Sets', description: 'Stylish co-ord kurti and palazzo set in printed rayon fabric.', fabric: 'Rayon', price: 999, priceUSD: 12, moq: 10, images: ['https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80'], badge: 'Best Seller', tags: ['palazzo', 'co-ord', 'casual'], isFeatured: true, stock: 180 },
    { name: 'Party Wear Cotton Kurti', category: 'kurtis', subcategory: 'Party Wear', description: 'Soft cotton party wear kurti with hand block print.', fabric: 'Cotton', price: 649, priceUSD: 8, moq: 15, images: ['https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=600&q=80'], tags: ['cotton', 'block print', 'casual'], stock: 400 },
    { name: 'Bridal Lehenga Choli', category: 'lehenga', subcategory: 'Bridal Lehenga', description: 'Stunning bridal lehenga with heavy embroidery, sequence work and dupatta.', fabric: 'Net + Silk', price: 3799, priceUSD: 45, moq: 6, images: ['/images/lehenga.png'], tags: ['bridal', 'wedding', 'heavy work'], isFeatured: true, stock: 80 },
    { name: 'Party Wear Lehenga', category: 'lehenga', subcategory: 'Party Lehenga', description: 'Elegant party lehenga with printed skirt and embroidered blouse.', fabric: 'Georgette', price: 2299, priceUSD: 28, moq: 8, images: ['/images/lehenga.png'], tags: ['party', 'printed', 'festive'], isFeatured: true, stock: 120 },
    { name: 'Kids Lehenga Set', category: 'lehenga', subcategory: 'Kids Lehenga', description: 'Adorable kids festive lehenga with choli and dupatta.', fabric: 'Net', price: 999, priceUSD: 12, moq: 12, images: ['/images/lehenga.png'], tags: ['kids', 'festive', 'cute'], stock: 200 },
    { name: 'Georgette Salwar Kameez', category: 'suits', subcategory: 'Palazzo Suits', description: 'Elegant georgette salwar kameez with embroidered yoke and palms.', fabric: 'Georgette', price: 1199, priceUSD: 14, moq: 10, images: ['/images/saree.png'], badge: 'Export Pack', tags: ['georgette', 'embroidery', 'party'], isFeatured: true, stock: 300 },
    { name: 'Designer Pashmina Suit', category: 'suits', subcategory: 'Pashmina Suits', description: 'Premium pashmina woollen suit set perfect for winters.', fabric: 'Pashmina', price: 1849, priceUSD: 22, moq: 10, images: ['/images/saree.png'], badge: 'New', tags: ['pashmina', 'winter', 'premium'], isFeatured: true, stock: 150 },
    { name: 'Cotton Straight Suit', category: 'suits', subcategory: 'Cotton Suits', description: 'Comfortable daily wear cotton straight cut suit.', fabric: 'Cotton', price: 699, priceUSD: 8.5, moq: 15, images: ['/images/saree.png'], tags: ['cotton', 'casual', 'daily wear'], stock: 450 },
    { name: 'Designer Party Gown', category: 'gowns', subcategory: 'Party Wear Gowns', description: 'Glamorous party wear gown with trail and deep back.', fabric: 'Net', price: 2599, priceUSD: 31, moq: 6, images: ['/images/gown.png'], tags: ['gown', 'party', 'trail'], isFeatured: true, stock: 90 },
    { name: 'Designer Men\'s Kurta', category: 'mens', subcategory: 'Designer Kurtas', description: 'Premium silk blend men\'s kurta with embroidery for festive occasions.', fabric: 'Silk Blend', price: 1299, priceUSD: 15.5, moq: 10, images: ['/images/menswear.png'], tags: ['mens', 'festive', 'kurta'], isFeatured: true, stock: 200 },
  ]);

  // Testimonials
  await Testimonial.insertMany([
    { name: 'Priya Ramachandran', country: 'London, UK', countryFlag: '🇬🇧', text: 'The quality of the Banarasi sarees we received exceeded all our expectations. Our boutique in London sells out every batch within days. Suthali Export is our go-to supplier.', rating: 5, initials: 'PR', sortOrder: 1 },
    { name: 'Amira Hassan', country: 'Dubai, UAE', countryFlag: '🇦🇪', text: 'We have been importing ethnic wear from India for 8 years and Suthali Export stands out for their reliability, competitive pricing and the variety of their collection.', rating: 5, initials: 'AH', sortOrder: 2 },
    { name: 'Jasmine Selvam', country: 'Toronto, Canada', countryFlag: '🇨🇦', text: 'Custom packaging with our logo and private labelling — they handled everything professionally. Highly recommend Suthali Export for anyone building an ethnic fashion brand abroad.', rating: 5, initials: 'JS', sortOrder: 3 },
    { name: 'Fatima Al-Sayed', country: 'Muscat, Oman', countryFlag: '🇴🇲', text: 'Excellent communication, fast shipping and the products were even more beautiful in person. Will definitely order again for the upcoming Eid season.', rating: 5, initials: 'FA', sortOrder: 4 },
    { name: 'Sarah Thompson', country: 'Melbourne, Australia', countryFlag: '🇦🇺', text: 'Their MOQ is very reasonable for small boutiques like ours. The Lehenga collection they sent was absolutely stunning — our customers loved every piece.', rating: 5, initials: 'ST', sortOrder: 5 },
  ]);

  console.log('✅ Database seeded successfully!');
  console.log('📊 Products: 14 | Categories: 6 | Testimonials: 5');
  await mongoose.disconnect();
};

seed().catch(console.error);

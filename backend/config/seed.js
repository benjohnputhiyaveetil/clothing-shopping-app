const Product = require('../models/Product');
const Category = require('../models/Category');
const Testimonial = require('../models/Testimonial');
const Admin = require('../models/Admin');

const defaultCategories = [
  { name: 'Sarees', slug: 'sarees', image: '/images/silk_saree.png', description: 'Silk, Georgette, Cotton, Chiffon Sarees', subcategories: ['Silk Sarees', 'Georgette Sarees', 'Cotton Sarees', 'Designer Sarees', 'Wedding Sarees'], sortOrder: 1, isActive: true },
  { name: 'Kurtis', slug: 'kurtis', image: '/images/anarkali_kurti.png', description: 'Designer, Party, Cotton Kurtis', subcategories: ['Designer Kurtis', 'Anarkali Kurtis', 'Cotton Kurtis', 'Party Wear'], sortOrder: 2, isActive: true },
  { name: 'Lehengas', slug: 'lehenga', image: '/images/bridal_lehenga.png', description: 'Bridal, Party Wear, Kids Lehengas', subcategories: ['Bridal Lehenga', 'Party Lehenga', 'Kids Lehenga'], sortOrder: 3, isActive: true },
  { name: 'Salwar Suits', slug: 'suits', image: '/images/suit_hero.png', description: 'Anarkali, Straight Cut, Palazzo Suits', subcategories: ['Anarkali Suits', 'Palazzo Suits', 'Pashmina Suits', 'Cotton Suits'], sortOrder: 4, isActive: true },
  { name: 'Gowns', slug: 'gowns', image: '/images/gown.png', description: 'Designer and Party Wear Gowns', subcategories: ['Designer Gowns', 'Party Wear Gowns'], sortOrder: 5, isActive: true },
  { name: "Men's Wear", slug: 'mens', image: '/images/menswear.png', description: 'Kurta, Sherwani, Designer Sets', subcategories: ['Designer Kurtas', 'Sherwani', 'Koti Set'], sortOrder: 6, isActive: true },
];

const defaultProducts = [
    { name: 'Banarasi Silk Saree', category: 'sarees', subcategory: 'Silk Sarees', description: 'Exquisite handwoven Banarasi silk saree with zari work.', fabric: 'Pure Banarasi Silk', price: 1499, priceUSD: 18, moq: 10, images: ['/images/silk_saree.png'], sizes: ['Free Size'], badge: 'New', tags: ['silk', 'banarasi'], isFeatured: true, stock: 200, isActive: true },
    { name: 'Georgette Designer Saree', category: 'sarees', subcategory: 'Georgette Sarees', description: 'Light georgette saree with embroidered border.', fabric: 'Georgette', price: 899, priceUSD: 11, moq: 10, images: ['/images/saree.png'], sizes: ['Free Size'], badge: 'Trending', tags: ['georgette'], isFeatured: true, stock: 300, isActive: true },
    { name: 'Designer Anarkali Kurti', category: 'kurtis', subcategory: 'Anarkali Kurtis', description: 'Long flared Anarkali kurti with intricate embroidery.', fabric: 'Rayon', price: 799, priceUSD: 9.5, moq: 12, images: ['/images/anarkali_kurti.png'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], badge: 'Trending', tags: ['anarkali'], isFeatured: true, stock: 250, isActive: true },
    { name: 'Bridal Lehenga Choli', category: 'lehenga', subcategory: 'Bridal Lehenga', description: 'Stunning bridal lehenga with heavy embroidery.', fabric: 'Net + Silk', price: 3799, priceUSD: 45, moq: 6, images: ['/images/bridal_lehenga.png'], sizes: ['S', 'M', 'L', 'XL'], tags: ['bridal'], isFeatured: true, stock: 80, isActive: true },
    { name: 'Georgette Salwar Kameez', category: 'suits', subcategory: 'Palazzo Suits', description: 'Elegant georgette salwar kameez.', fabric: 'Georgette', price: 1199, priceUSD: 14, moq: 10, images: ['/images/salwar_kameez.png'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], badge: 'Export Pack', tags: ['georgette'], isFeatured: true, stock: 300, isActive: true },
    { name: 'Designer Party Gown', category: 'gowns', subcategory: 'Party Wear Gowns', description: 'Glamorous party wear gown.', fabric: 'Net', price: 2599, priceUSD: 31, moq: 6, images: ['/images/gown.png'], sizes: ['S', 'M', 'L', 'XL'], tags: ['gown'], isFeatured: true, stock: 90, isActive: true },
    { name: 'Designer Men\'s Kurta', category: 'mens', subcategory: 'Designer Kurtas', description: 'Premium silk blend men\'s kurta.', fabric: 'Silk Blend', price: 1299, priceUSD: 15.5, moq: 10, images: ['/images/menswear.png'], sizes: ['M', 'L', 'XL', 'XXL'], tags: ['mens'], isFeatured: true, stock: 200, isActive: true },
    { name: 'Cotton Straight Suit', category: 'suits', subcategory: 'Cotton Suits', description: 'Comfortable daily wear cotton suit.', fabric: 'Cotton', price: 699, priceUSD: 8.5, moq: 15, images: ['/images/pashmina_suit.png'], sizes: ['S', 'M', 'L', 'XL', 'XXL'], tags: ['cotton'], isFeatured: true, stock: 450, isActive: true },
    { name: 'Printed Cotton Saree', category: 'sarees', subcategory: 'Cotton Sarees', description: 'Comfortable cotton saree.', fabric: 'Cotton', price: 599, priceUSD: 7.5, moq: 20, images: ['/images/cotton_saree.png'], sizes: ['Free Size'], tags: ['cotton'], isFeatured: true, stock: 500, isActive: true }
  ];

const defaultTestimonials = [
  { name: 'Priya Ramachandran', country: 'London, UK', countryFlag: '🇬🇧', text: 'The quality of the Banarasi sarees we received exceeded all our expectations.', rating: 5, initials: 'PR', sortOrder: 1, isActive: true },
  { name: 'Amira Hassan', country: 'Dubai, UAE', countryFlag: '🇦🇪', text: 'Suthali Export stands out for their reliability and variety.', rating: 5, initials: 'AH', sortOrder: 2, isActive: true },
  { name: 'Jasmine Selvam', country: 'Toronto, Canada', countryFlag: '🇨🇦', text: 'Custom packaging and private labelling — they handled everything professionally.', rating: 5, initials: 'JS', sortOrder: 3, isActive: true },
];

const seedDatabase = async () => {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      await Admin.create({ name: 'Admin', email: 'admin@suthaliexport.com', password: 'Admin@1234' });
    }

    const catCount = await Category.countDocuments();
    if (catCount === 0) {
      await Category.insertMany(defaultCategories);
    }

    // Force refresh the catalog with correct image paths
    await Product.deleteMany({});
    await Product.insertMany(defaultProducts);

    const testiCount = await Testimonial.countDocuments();
    if (testiCount === 0) {
      await Testimonial.insertMany(defaultTestimonials);
    }

    console.log('Database catalog refreshed with correct image paths!');
  } catch (err) {
    console.error('Failed to seed database:', err);
  }
};

module.exports = seedDatabase;

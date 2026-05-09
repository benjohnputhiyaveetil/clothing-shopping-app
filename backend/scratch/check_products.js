require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

async function check() {
  await mongoose.connect(process.env.MONGODB_URI);
  const products = await Product.find({}).limit(5);
  console.log(JSON.stringify(products, null, 2));
  await mongoose.disconnect();
}

check();

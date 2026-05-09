const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true, enum: ['sarees','kurtis','lehenga','suits','gowns','mens','nightwear','dupatta','blouse'] },
  subcategory: String,
  description: String,
  fabric: String,
  price: { type: Number, required: true },
  priceUSD: Number,
  moq: { type: Number, default: 10 },
  stock: { type: Number, default: 0 },
  images: [String],
  sizes: { type: [String], default: ['S', 'M', 'L', 'XL', 'XXL'] },
  badge: String,
  tags: [String],
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);

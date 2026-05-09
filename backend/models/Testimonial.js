const mongoose = require('mongoose');
const testimonialSchema = new mongoose.Schema({
  name: String, country: String, countryFlag: String,
  text: String, rating: { type: Number, default: 5 },
  initials: String, isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });
module.exports = mongoose.model('Testimonial', testimonialSchema);

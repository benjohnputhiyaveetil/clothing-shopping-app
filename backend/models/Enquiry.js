const mongoose = require('mongoose');
const enquirySchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: String,
  email: { type: String, required: true },
  phone: String,
  country: String,
  category: String,
  message: { type: String, required: true },
  productName: String,
  status: { type: String, enum: ['new','contacted','converted','closed'], default: 'new' },
}, { timestamps: true });
module.exports = mongoose.model('Enquiry', enquirySchema);

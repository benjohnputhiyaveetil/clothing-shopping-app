const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Testimonial = require('../models/Testimonial');
const { protect } = require('../middleware/auth');
router.get('/categories', async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const cats = await Category.find(filter).sort('sortOrder');
    res.json({ success: true, data: cats });
  }
  catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.post('/categories', protect, async (req, res) => {
  try { const cat = await Category.create(req.body); res.status(201).json({ success: true, data: cat }); }
  catch (err) { res.status(400).json({ success: false, message: err.message }); }
});
router.put('/categories/:id', protect, async (req, res) => {
  try { const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json({ success: true, data: cat }); }
  catch (err) { res.status(400).json({ success: false, message: err.message }); }
});
router.delete('/categories/:id', protect, async (req, res) => {
  try { await Category.findByIdAndDelete(req.params.id); res.json({ success: true, message: 'Deleted' }); }
  catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.get('/testimonials', async (req, res) => {
  try {
    const filter = req.query.all === 'true' ? {} : { isActive: true };
    const t = await Testimonial.find(filter).sort('sortOrder');
    res.json({ success: true, data: t });
  }
  catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.post('/testimonials', protect, async (req, res) => {
  try { const t = await Testimonial.create(req.body); res.status(201).json({ success: true, data: t }); }
  catch (err) { res.status(400).json({ success: false, message: err.message }); }
});
router.put('/testimonials/:id', protect, async (req, res) => {
  try { const t = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json({ success: true, data: t }); }
  catch (err) { res.status(400).json({ success: false, message: err.message }); }
});
router.delete('/testimonials/:id', protect, async (req, res) => {
  try { await Testimonial.findByIdAndDelete(req.params.id); res.json({ success: true, message: 'Deleted' }); }
  catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.get('/stats', protect, async (req, res) => {
  try {
    const Product = require('../models/Product');
    const Enquiry = require('../models/Enquiry');
    const [totalProducts, totalEnquiries, newEnquiries, featuredProducts] = await Promise.all([
      Product.countDocuments({ isActive: true }), Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'new' }), Product.countDocuments({ isFeatured: true })
    ]);
    const recentEnquiries = await Enquiry.find().sort('-createdAt').limit(5);
    res.json({ success: true, data: { totalProducts, totalEnquiries, newEnquiries, featuredProducts, recentEnquiries } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
module.exports = router;

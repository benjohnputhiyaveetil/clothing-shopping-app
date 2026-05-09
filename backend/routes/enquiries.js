const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const { protect } = require('../middleware/auth');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

router.post('/', async (req, res) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    
    // Send email notification
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER || 'noreply@suthaliexport.com',
        to: process.env.EMAIL_USER || 'rishanrihan04@gmail.com',
        subject: `New Enquiry from ${req.body.firstName} ${req.body.lastName || ''}`,
        html: `
        <!DOCTYPE html>
        <html>
        <head>
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
          .header { background-color: #2c221a; padding: 20px; text-align: center; border-bottom: 4px solid #c29958; }
          .header h1 { color: #ffffff; margin: 0; font-size: 24px; font-weight: 300; letter-spacing: 2px; }
          .header span { color: #c29958; }
          .content { padding: 30px; color: #333333; line-height: 1.6; }
          .content h2 { color: #2c221a; font-size: 20px; margin-top: 0; border-bottom: 1px solid #eeeeee; padding-bottom: 10px; }
          .field { margin-bottom: 15px; }
          .field-label { font-weight: bold; color: #555555; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
          .field-value { margin-top: 4px; font-size: 15px; color: #222222; background: #f9f9f9; padding: 10px; border-left: 3px solid #c29958; border-radius: 2px; }
          .footer { background-color: #f9f9f9; padding: 15px; text-align: center; color: #888888; font-size: 12px; border-top: 1px solid #eeeeee; }
        </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>SUTHALI <span>EXPORT</span></h1>
            </div>
            <div class="content">
              <h2>New Catalogue Enquiry</h2>
              
              <div class="field">
                <div class="field-label">Full Name</div>
                <div class="field-value">${req.body.firstName} ${req.body.lastName || ''}</div>
              </div>
              
              <div class="field">
                <div class="field-label">Email Address</div>
                <div class="field-value"><a href="mailto:${req.body.email}" style="color: #c29958;">${req.body.email}</a></div>
              </div>
              
              <div class="field">
                <div class="field-label">WhatsApp / Phone</div>
                <div class="field-value">${req.body.phone || 'N/A'}</div>
              </div>
              
              ${req.body.productImage ? `
              <div class="field">
                <div class="field-label">Product Image</div>
                <div class="field-value" style="text-align:center;">
                  <img src="${req.body.productImage}" alt="Product" style="max-width: 100%; height: auto; border-radius: 4px; border: 1px solid #ddd;" />
                </div>
              </div>
              ` : ''}
              
              <div class="field">
                <div class="field-label">Product Name</div>
                <div class="field-value">${req.body.productName || 'N/A'}</div>
              </div>

              <div class="field">
                <div class="field-label">Order Details</div>
                <div class="field-value">Size: <strong>${req.body.size || 'N/A'}</strong> | Quantity: <strong>${req.body.quantity || 'N/A'}</strong></div>
              </div>
              
              <div class="field">
                <div class="field-label">Category of Interest</div>
                <div class="field-value">${req.body.category || 'N/A'}</div>
              </div>
              
              <div class="field">
                <div class="field-label">Message / Requirements</div>
                <div class="field-value" style="white-space: pre-wrap;">${req.body.message}</div>
              </div>
            </div>
            <div class="footer">
              This is an automated message from the Suthali Export website.<br>
              Reply directly to the customer's email to start the conversation.
            </div>
          </div>
        </body>
        </html>
        `
      };
      
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        console.log('Email notification sent to rishanrihan04@gmail.com');
      } else {
        console.log('EMAIL_USER or EMAIL_PASS missing in .env. Skipping email to rishanrihan04@gmail.com.');
      }
    } catch (emailErr) {
      console.error('Failed to send email:', emailErr);
    }

    res.status(201).json({ success: true, message: 'Enquiry submitted!', data: { id: enquiry._id } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const total = await Enquiry.countDocuments(query);
    const enquiries = await Enquiry.find(query).sort('-createdAt').skip((page-1)*parseInt(limit)).limit(parseInt(limit));
    res.json({ success: true, data: enquiries, pagination: { total, page: parseInt(page), pages: Math.ceil(total/limit) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const e = await Enquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: e });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.delete('/:id', protect, async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
module.exports = router;

const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true },
    email:   {
      type: String, required: true, trim: true, lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email address']
    },
    subject: { type: String, default: 'General Inquiry', trim: true },
    message: { type: String, required: true, minlength: 10 },
    read:    { type: Boolean, default: false },
    replied: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', contactSchema);

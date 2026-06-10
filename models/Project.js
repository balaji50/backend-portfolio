const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, required: true },
    longDesc:    { type: String, default: '' },
    tech:        [{ type: String, trim: true }],
    imageUrl:    { type: String, default: '' },
    liveUrl:     { type: String, default: '' },
    githubUrl:   { type: String, default: '' },
    featured:    { type: Boolean, default: false },
    order:       { type: Number, default: 0 },
    category:    {
      type: String,
      enum: ['web', 'mobile', 'backend', 'other'],
      default: 'web'
    }
  },
  { timestamps: true }
);

// Index for faster queries
projectSchema.index({ featured: -1, order: 1 });

module.exports = mongoose.model('Project', projectSchema);

const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  level:      { type: Number, min: 0, max: 100, default: 80 },
  category:   { type: String, default: 'General' },
  icon:       { type: String, default: '' }
}, { _id: false });

const experienceSchema = new mongoose.Schema({
  company:    { type: String, required: true },
  role:       { type: String, required: true },
  period:     { type: String, required: true },
  description:{ type: String, default: '' },
  current:    { type: Boolean, default: false }
}, { _id: false });

const profileSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    title:       { type: String, required: true },
    bio:         { type: String, default: '' },
    avatarUrl:   { type: String, default: '' },
    email:       { type: String, default: '' },
    phone:       { type: String, default: '' },
    location:    { type: String, default: '' },
    github:      { type: String, default: '' },
    linkedin:    { type: String, default: '' },
    twitter:     { type: String, default: '' },
    resumeUrl:   { type: String, default: '' },
    skills:      [skillSchema],
    experience:  [experienceSchema],
    education:   [{
      institution: String,
      degree:      String,
      year:        String
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);

const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  interest: {
    type: String,
    required: true,
    trim: true,
  },
  skills: {
    type: String,
    trim: true,
  },
  motivation: {
    type: String,
    required: true,
    trim: true,
  },
});

module.exports = mongoose.model("Volunteer", volunteerSchema);

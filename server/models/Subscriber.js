const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },

  isSubscribed: {
    type: Boolean,
    default: true,
  },
  unsubscribedAt: {
    type: Date,
    default: null,
  },
  consentGiven: {
    type: Boolean,
    default: false,
  },
  consentDate: {
    type: Date,
    default: null,
  },
});

module.exports = mongoose.model("Subscriber", subscriberSchema);

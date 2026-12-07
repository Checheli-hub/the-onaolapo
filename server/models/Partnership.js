const mongoose = require("mongoose");

const partnershipSchema = new mongoose.Schema({
  organisationName: { type: String, required: true, trim: true },
  contactPerson: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  organisationType: { type: String, required: true, trim: true },
  partnershipIdea: { type: String, required: true, trim: true },
});

module.exports = mongoose.model("Partnership", partnershipSchema);

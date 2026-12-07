const mongoose = require("mongoose");

const youthProgrammeSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  applicantType: { type: String, required: true, trim: true },
  guardianName: { type: String, trim: true },
  guardianPhone: { type: String, trim: true },
  programmeInterest: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
});

module.exports = mongoose.model("YouthProgramme", youthProgrammeSchema);

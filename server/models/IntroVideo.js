const mongoose = require("mongoose");

const introVideoSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      required: true,
      enum: ["home", "episodes"],
      unique: true,
    },
    videoUrl: {
      type: String,
      required: true,
      trim: true,
    },
    poster: {
      url: {
        type: String,
        default: "",
      },
      publicId: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("IntroVideo", introVideoSchema);

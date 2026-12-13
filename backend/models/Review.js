const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5, validate: value => Number.isInteger(value * 2) },
  quote: { type: String, required: true, trim: true },
  language: { type: String, required: true, enum: ["ar", "en"] },
  photo: String,
  initials: String
});

module.exports = mongoose.model("Review", schema);

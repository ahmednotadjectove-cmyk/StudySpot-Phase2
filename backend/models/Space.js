const mongoose = require("mongoose");

const text = { type: String, required: true, trim: true, maxlength: 2000 };
const schema = new mongoose.Schema({
  name: text,
  area: text,
  location: text,
  description: text,
  price: { type: Number, required: true, min: 1, max: 10000 },
  photo: { type: String, required: true, enum: ["shoreline", "margin", "tramline", "courtyard", "hero"].map(name => "assets/" + name + ".jpg") },
  alt: text,
  amenities: { type: [String], validate: list => list.length > 0 && list.every(item => item.trim().length > 0) }
});
module.exports = mongoose.model("Space", schema);

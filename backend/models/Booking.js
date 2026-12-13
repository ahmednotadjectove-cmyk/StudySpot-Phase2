const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  spaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Space", required: true },
  spaceName: { type: String, required: true },
  date: { type: String, required: true },
  hour: { type: Number, required: true },
  total: { type: Number, required: true },
  visitor: { type: String, required: true, select: false }
}, { timestamps: true });
// Only one booking can use the same space, date and hour.
schema.index({ spaceId: 1, date: 1, hour: 1 }, { unique: true });
module.exports = mongoose.model("Booking", schema);

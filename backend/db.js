const mongoose = require("mongoose");

module.exports = () => mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/studyspot_phase2", {
  serverSelectionTimeoutMS: 5000
});

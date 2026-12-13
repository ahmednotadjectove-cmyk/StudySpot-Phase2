const mongoose = require("mongoose");
const connect = require("./db");
const Space = require("./models/Space");
const Review = require("./models/Review");
const reviews = require("./reviews.json");
const { spaces } = require("./data");

async function seed() {
  await connect();
  for (const { id, ...space } of spaces) {
    const _id = id.padStart(24, "0");
    // Keep existing edits when the seed script runs again.
    await Space.updateOne({ _id }, { $setOnInsert: space }, { upsert: true, runValidators: true });
  }
  for (const { _id, ...review } of reviews) {
    await Review.updateOne({ _id }, { $setOnInsert: review }, { upsert: true, runValidators: true });
  }
  console.log("Seed complete. Total spaces:", await Space.countDocuments(), "Reviews:", await Review.countDocuments());
}
seed().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => mongoose.disconnect());

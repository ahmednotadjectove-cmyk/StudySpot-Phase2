const express = require("express");
const mongoose = require("mongoose");
const { randomUUID } = require("node:crypto");
const path = require("node:path");
const connect = require("./db");
const Space = require("./models/Space");
const Booking = require("./models/Booking");
const Review = require("./models/Review");
const { sampleSlots } = require("./data");

const app = express();
app.use(express.json({ limit: "32kb" }));
app.use((req, res, next) => {
  const cookie = (req.headers.cookie || "").split(";").map(value => value.trim()).find(value => /^visitor=[0-9a-f-]{36}$/.test(value));
  req.visitor = cookie ? cookie.slice(8) : randomUUID();
  if (!cookie) res.cookie("visitor", req.visitor, { httpOnly: true, sameSite: "lax", maxAge: 365 * 86400000 });
  next();
});

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

function checkId(id) {
  if (typeof id !== "string" || !mongoose.isObjectIdOrHexString(id)) fail(400, "Invalid ID.");
}

function availableDates() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  return sampleSlots.map(({dayOffset, hour}) => {
    const date = new Date(today + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + dayOffset);
    return { date: date.toISOString().slice(0, 10), hour };
  });
}

function spaceFields(body) {
  const fields = {};
  for (const key of ["name", "area", "location", "description", "alt", "photo"]) {
    if (typeof body?.[key] !== "string" || !body[key].trim()) fail(400, "Missing or invalid " + key + ".");
    fields[key] = body[key].trim();
  }
  if (!Number.isFinite(body.price)) fail(400, "Enter a numeric hourly price.");
  if (!Array.isArray(body.amenities) || !body.amenities.every(value => typeof value === "string")) fail(400, "Enter an amenities list.");
  return { ...fields, price: body.price, amenities: body.amenities };
}

app.param("id", (req, res, next, id) => { checkId(id); next(); });
app.get("/api/reviews", async (req, res) => {
  const reviews = await Review.find().sort({ _id: 1 }).select("-_id -__v").lean();
  res.json(reviews);
});
app.get("/api/spaces", async (req, res) => {
  const query = {};
  if (req.query.area) query.area = String(req.query.area);
  if (req.query.maxPrice !== undefined) {
    const limit = Number(req.query.maxPrice);
    if (!Number.isFinite(limit) || limit < 0) fail(400, "Invalid maximum price.");
    query.price = { $lte: limit };
  }
  res.json(await Space.find(query).sort({ _id: 1 }).lean());
});

app.get("/api/spaces/:id", async (req, res) => {
  const space = await Space.findById(req.params.id).lean();
  if (!space) fail(404, "Space not found.");
  const bookings = await Booking.find({ spaceId: space._id }, "date hour").lean();
  const slots = availableDates().map(slot => ({
    ...slot, booked: bookings.some(item => item.date === slot.date && item.hour === slot.hour)
  }));
  res.json({ ...space, slots });
});

app.post("/api/spaces", async (req, res) => {
  res.status(201).json(await Space.create(spaceFields(req.body)));
});
app.put("/api/spaces/:id", async (req, res) => {
  const space = await Space.findByIdAndUpdate(req.params.id, { $set: spaceFields(req.body) }, { new: true, runValidators: true });
  if (!space) fail(404, "Space not found.");
  res.json(space);
});
app.delete("/api/spaces/:id", async (req, res) => {
  if (await Booking.exists({ spaceId: req.params.id })) fail(409, "Cancel the bookings before deleting this space.");
  if (!await Space.findByIdAndDelete(req.params.id)) fail(404, "Space not found.");
  res.sendStatus(204);
});

app.get("/api/bookings", async (req, res) => {
  const query = req.query.mine === "1" ? { visitor: req.visitor } : {};
  res.json(await Booking.find(query).sort({ date: 1, hour: 1 }).lean());
});
app.post("/api/bookings", async (req, res) => {
  const { spaceId, date, hour } = req.body || {};
  checkId(spaceId);
  if (!availableDates().some(slot => slot.date === date && slot.hour === hour)) fail(400, "Choose an available one-hour slot.");
  const space = await Space.findById(spaceId);
  if (!space) fail(404, "Space not found.");
  // Save the current rate so later price changes do not affect this booking.
  const booking = await Booking.create({ spaceId, spaceName: space.name, total: space.price, date, hour, visitor: req.visitor });
  res.status(201).json({ _id: booking._id, spaceName: booking.spaceName, date, hour, total: booking.total });
});
app.delete("/api/bookings/:id", async (req, res) => {
  if (!await Booking.findOneAndDelete({ _id: req.params.id, visitor: req.visitor })) fail(404, "Booking not found for this visitor.");
  res.sendStatus(204);
});

app.use("/api", (req, res) => res.status(404).json({ error: "API route not found." }));
app.use(express.static(path.join(__dirname, "../frontend")));
app.use((error, req, res, next) => {
  if (error.code === 11000) return res.status(409).json({ error: "This slot is already booked." });
  const status = error.status || (error.name === "ValidationError" ? 400 : 500);
  res.status(status).json({ error: status >= 500 ? "Database request failed." : error.message });
});

async function start() {
  await connect();
  await Booking.init();
  const port = Number(process.env.PORT || 3000);
  app.listen(port, "127.0.0.1", () => console.log("StudySpot ready at http://127.0.0.1:" + port));
}
start().catch(error => { console.error(error.message); process.exit(1); });

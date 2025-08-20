const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// In-memory events (resets on server restart)
let events = [
  { id: 1, title: "Sample Event", date: "2025-08-25", location: "Online" }
];

app.get("/", (req, res) => {
  res.send("Event Management API is running ✅");
});

// Get all events
app.get("/api/events", (req, res) => {
  res.json(events);
});

// Create an event
app.post("/api/events", (req, res) => {
  const { title, date, location } = req.body || {};
  if (!title || !date || !location) {
    return res.status(400).json({ error: "title, date and location are required" });
  }
  const newEvent = { id: events.length + 1, title, date, location };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend server running on port ${PORT}`);
});

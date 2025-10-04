// server.js (or app.js)
require("dotenv/config");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const compression = require("compression");

const userRouter = require("./routers/userRouter");
const orderRouter = require("./routers/orderRouter");

const app = express();
global.__basedir = __dirname;

// Middleware
app.use(compression());

// CORS: allow only your frontend
const FRONTEND_URL = process.env.FRONTEND_URL || "https://burgerbuilder2426.netlify.app";
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));

app.use(express.json());

// Routes
app.use("/user", userRouter);
app.use("/orders", orderRouter);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// MongoDB connection
const mongoAtlasUri = process.env.MONGODB_URL;

mongoose.connection.on("connected", () => console.log("✅ Mongoose is connected"));
mongoose.connection.on("error", (err) => console.error("❌ Mongoose connection error:", err.message));
mongoose.connection.on("disconnected", () => console.warn("⚠️ Mongoose disconnected"));

// Connect to MongoDB and start server
mongoose.connect(mongoAtlasUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  tlsAllowInvalidCertificates: true, // for testing only, not recommended for production
})
.then(() => {
  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
})
.catch((err) => {
  console.error("❌ Could not connect to MongoDB:", err.message);
  process.exit(1);
});

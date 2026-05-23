import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

// DATABASE
connectDB();

// MIDDLEWARE
app.use(cors());

app.use(express.json());

// LOGGER
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// ROUTES
app.use("/api/contact", contactRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
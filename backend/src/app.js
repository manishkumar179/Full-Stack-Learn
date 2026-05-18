require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.route");
const entryRoutes = require("./routes/entry.route");
const dashboardRoutes = require("./routes/dashboard.route");
const cookieParser = require("cookie-parser");
const cors = require("cors");

connectDB();
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://frontend-learn-rho.vercel.app/"
   ],
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;

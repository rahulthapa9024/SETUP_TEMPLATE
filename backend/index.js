const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/userRouter");
const cors = require("cors");
require("dotenv").config(); // so you can use .env file

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

mongoose
  .connect(process.env.DB_CONNECT_STRING)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.use("/auth", authRoutes);
app.get("/get", (req, res) => {
  res.send("Hello from test server");
});
// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});

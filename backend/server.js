require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// middleware
app.use(cors());
app.use(express.json());

// check if server's runnin
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "TaskFlow backend is running" });
});

// task routes
app.use("/api/tasks", taskRoutes);

// databs connctn & start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
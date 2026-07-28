require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const datasetRoutes = require("./routes/datasetRoutes");

const app = express();

connectDB();

app.use(cors()); 
app.use(express.json()); 

app.get("/", (req, res) => {
  res.json({ message: "StatsUSA Dataset Explorer API is running" });
});

app.use("/api/datasets", datasetRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

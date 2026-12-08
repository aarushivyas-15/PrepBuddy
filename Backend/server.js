const express = require("express");
const cors = require("cors");
require("dotenv").config();

const atsRoutes = require("./routes/atsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("PrepBuddy Backend Running");
});

app.use("/api/ats", atsRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

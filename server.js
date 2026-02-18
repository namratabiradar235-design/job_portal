const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("api/jobs",require("./routes/jobRoute"));
app.use("api/application",require("./routes/applicationRoute"));

app.listen(5001, () => {
  console.log("Server is running on the port 5001");
});
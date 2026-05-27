const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const resourceRoutes = require("./routes/resourceRoutes");
const authRoutes = require("./routes/authRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resources", resourceRoutes);
app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
});
const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const compression = require("compression");

const dotenv = require("dotenv");
dotenv.config();

const PORT = process.env.PORT || 3000;

// MIDDLEWARE SETUP 
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());
app.use(compression()); // Before the route. It will compress the simple normal text data.

// DATABASE CONNECTION 
mongoose.connect(process.env.MONGODB_URI);

// ROUTES 
app.use("/admin", require("./routes/admin"));
app.use("/", require("./routes/frontend"));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

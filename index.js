/**
 * Using model view controller concept to divide the codebase into mutiple files for easier debugging and access later
 */

const express = require("express");
const app = express();
const PORT = 8000;

const { connectToMongoDB } = require("./DBconnect");
const urlRoute = require("./routes/url");

connectToMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("MongoDB connected"),
);

app.use(express.json());

app.use("/url", urlRoute);

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));

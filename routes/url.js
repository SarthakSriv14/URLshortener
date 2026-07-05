/**
 * Importing the functions created in our controllers folder
 * Defining different routes here
 */

const express = require("express");
const {
  handleGenerateNewShortURL,
  handleShowURL,
  handleShowAnalytics,
} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShortURL);

router.get("/analytics/:shortId", handleShowAnalytics);

router.get("/:shortId", handleShowURL);

module.exports = router;

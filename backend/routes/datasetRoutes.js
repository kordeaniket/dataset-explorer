const express = require("express");
const router = express.Router();
const {
  getDatasets,
  searchDatasets,
  getDatasetById,
} = require("../controllers/datasetController");

router.get("/search", searchDatasets);
router.get("/:id", getDatasetById);
router.get("/", getDatasets);

module.exports = router;

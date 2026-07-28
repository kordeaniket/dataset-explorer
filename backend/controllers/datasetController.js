const mongoose = require("mongoose");
const Dataset = require("../models/Dataset");

const getDatasets = async (req, res) => {
  try {
    const { category, q } = req.query;

    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (q) {
      const searchRegex = new RegExp(q, "i");
      filter.$or = [{ name: searchRegex }, { description: searchRegex }];
    }

    const datasets = await Dataset.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: datasets.length,
      data: datasets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching datasets",
      error: error.message,
    });
  }
};

const searchDatasets = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a search query using ?q=",
      });
    }

    const searchRegex = new RegExp(q, "i");
    const datasets = await Dataset.find({
      $or: [{ name: searchRegex }, { description: searchRegex }],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: datasets.length,
      data: datasets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while searching datasets",
      error: error.message,
    });
  }
};

const getDatasetById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid dataset ID format",
      });
    }

    const dataset = await Dataset.findById(id);

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found",
      });
    }

    res.status(200).json({
      success: true,
      data: dataset,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while fetching the dataset",
      error: error.message,
    });
  }
};

module.exports = {
  getDatasets,
  searchDatasets,
  getDatasetById,
};

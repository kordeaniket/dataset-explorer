const mongoose = require("mongoose");

const datasetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Dataset name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Demographics", "Healthcare", "Education", "Housing", "Economics"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    source: {
      type: String,
      required: [true, "Source is required"],
      trim: true,
    },
    geography: {
      type: String,
      required: [true, "Geography is required"],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "Year is required"],
    },
  },
  {
    timestamps: true, 
  }
);


datasetSchema.index({ name: "text", description: "text" });

module.exports = mongoose.model("Dataset", datasetSchema);

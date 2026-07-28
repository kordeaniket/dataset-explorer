
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Dataset = require("../models/Dataset");
const sampleDatasets = require("./sampleDatasets");

const seedDatabase = async () => {
  try {
    await connectDB();

    await Dataset.deleteMany();
    console.log("Existing datasets cleared");

    await Dataset.insertMany(sampleDatasets);
    console.log(`${sampleDatasets.length} datasets inserted successfully`);

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();

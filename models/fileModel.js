const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true },
    storedName: { type: String, required: true, unique: true },
    value: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

const fileModel = mongoose.model("files", fileSchema);

module.exports = fileModel;

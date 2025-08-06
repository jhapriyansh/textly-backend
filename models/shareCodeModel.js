const mongoose = require("mongoose");

const shareCodeSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      required: true,
      unique: true,
    },
    mappedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "texts",
    },
  },
  { timestamps: true }
);

const shareCodeModel = mongoose.model("shareCode", shareCodeSchema);

module.exports = shareCodeModel;

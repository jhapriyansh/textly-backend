const mongoose = require("mongoose");
const textSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const textModel = mongoose.model("texts", textSchema);
module.exports = textModel;

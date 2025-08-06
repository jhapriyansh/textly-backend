const shareCodeModel = require("../models/shareCodeModel");
const textModel = require("../models/textModel");
const createNote = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(404).send({
        success: false,
        message: "Please enter text",
      });
    }
    const data = new textModel({
      text: text,
    });
    const result = await data.save();
    const hash = result._id.toString().slice(18);
    const code = new shareCodeModel({
      value: hash,
      mappedTo: result._id,
    });
    await code.save();
    console.log(`Code is ${hash}`);
    res.status(200).send({
      success: true,
      message: "Created successfully",
      hash,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Create API error",
      error,
    });
  }
};

const getNote = async (req, res) => {
  try {
    const { code } = req.params;
    if (!code) {
      return res.status(404).send({
        success: false,
        message: "Please enter code",
      });
    }
    const findId = await shareCodeModel.findOne({ value: code });
    if (!findId) {
      return res.status(404).send({
        success: false,
        message: "Note not found",
      });
    }
    const noteVal = await textModel.findById(findId.mappedTo);
    return res.status(200).send({
      success: true,
      message: "Note: ",
      noteVal,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Get API error",
    });
  }
};

module.exports = { createNote, getNote };

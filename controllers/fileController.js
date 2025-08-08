const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const fileModel = require("../models/fileModel");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp + random hex + original extension
    const uniqueSuffix =
      Date.now() + "-" + crypto.randomBytes(4).toString("hex");
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext);
  },
});

const upload = multer({ storage });

const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    // Generate a unique 6-character share code (hex)
    const shareCode = crypto.randomBytes(3).toString("hex");

    const newFile = new fileModel({
      originalName: req.file.originalname,
      storedName: req.file.filename,
      value: shareCode,
    });

    const savedFile = await newFile.save();

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      shareCode,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "File upload error" });
  }
};

const downloadFile = async (req, res) => {
  try {
    const { code } = req.params;

    if (!code) {
      return res.status(404).json({ success: false, message: "Code required" });
    }

    // Find file by share 'value' code
    const fileEntry = await fileModel.findOne({ value: code });

    if (!fileEntry) {
      return res
        .status(404)
        .json({ success: false, message: "File not found" });
    }

    const filePath = path.join(__dirname, "../uploads/", fileEntry.storedName);

    res.download(filePath, fileEntry.originalName);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "File download error" });
  }
};

module.exports = {
  upload,
  uploadFile,
  downloadFile,
};

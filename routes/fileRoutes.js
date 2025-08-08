const express = require("express");
const router = express.Router();

const {
  upload,
  uploadFile,
  downloadFile,
} = require("../controllers/fileController");

router.post("/upload", upload.single("file"), uploadFile);
router.get("/download/:code", downloadFile);

module.exports = router;

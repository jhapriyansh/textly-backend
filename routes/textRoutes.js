const express = require("express");
const { createNote, getNote } = require("../controllers/textController");
const router = express.Router();

router.post("/create", createNote);
router.get("/getNote/:code", getNote);

module.exports = router;

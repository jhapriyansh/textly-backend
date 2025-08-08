const express = require("express");
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const colors = require("colors");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./db/connectdb");

dotenv.config();

// Create uploads folder if it doesn't exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log("✅ 'uploads' folder created");
}

connectDB();

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/v1/texts", require("./routes/textRoutes"));
app.use("/api/v1/files", require("./routes/fileRoutes"));

// Serve uploads folder
app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on PORT: ${process.env.PORT}`);
});

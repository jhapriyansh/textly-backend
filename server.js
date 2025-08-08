const express = require("express");
const app = express();
const dotenv = require("dotenv");
const colors = require("colors");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./db/connectdb");

dotenv.config();

connectDB();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/v1/texts", require("./routes/textRoutes"));

app.use("/api/v1/files", require("./routes/fileRoutes"));

app.use("/uploads", express.static("uploads"));


app.listen(process.env.PORT, () => {
  console.log(`Server is running on PORT: ${process.env.PORT}`);
});

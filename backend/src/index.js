require("dotenv").config();

const express = require("express");
const cors = require("cors");

const chatRouter = require("./routes/chat");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Biruh-Enat backend is running!");
});

app.use("/api/chat", chatRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
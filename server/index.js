const path = require("path");
const express = require("express");
const roomsRouter = require("./routes/rooms");

const PORT = process.env.PORT || 4000;

const app = express();
app.use(express.json());
app.use("/api/rooms", roomsRouter);
app.use(express.static(path.join(__dirname, "..", "public")));

app.listen(PORT, () => {
  console.log(`room-finder API listening on http://localhost:${PORT}`);
});

const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Seatalk Image API Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

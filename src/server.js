const express = require('express')
const converter = require("./hexToRGB")
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('RGB hex muunnin')
})

app.get("/hex-to-rgb", (req, res) => {
  const hex = req.query.hex;
  if (!hex) {
    return res.status(400).json({error: "Hex parameter missing"});
  }
  try {
    const rgb = converter.hexToRgb(hex)
    res.json(rgb)
  } catch (error) {
    res.status(400).json({ error: error.message});
  }
});

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => console.log(`Example app listening on port ${port}`));
}

module.exports = app;

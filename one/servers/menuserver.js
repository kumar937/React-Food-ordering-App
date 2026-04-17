const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/menu", async (req, res) => {
  try {
    const response = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.956924&lng=77.701127&restaurantId=740737",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Referer": "https://www.swiggy.com/",
          "Accept": "application/json"
        }
      }
    );

    const text = await response.text(); // use text first
    console.log("Status:", response.status);

    res.send(text);
  } catch (err) {
    console.error("Backend error:", err);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
import express from "express";
import play from "google-play-scraper";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/reviews", async (req, res) => {
  try {
    const appId = req.query.appId || "com.fdbr.android";

    const data = await play.reviews({
      appId,
      sort: play.sort.NEWEST,
      num: 50,
      country: "id",
      lang: "id",
    });

    res.json(data.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("PlayStore Scraper API is running!");
});

app.listen(PORT, () => {
  console.log("Server listening on port", PORT);
});
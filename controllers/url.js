const shortid = require("shortid");
const URL = require("../models/url");

async function renderHomePage(req, res) {
      const urls = await URL.find();
      res.render("home", { urls });
}

async function handleGenerateNewShortUrl(req, res) {
      const body = req.body;
      if (!body.url) {
            return res.status(400).json({ error: "URL is required" });
      }

      const shortID = shortid();

      await URL.create({
            shortId: shortID,
            redirectUrl: body.url,
            visitHistory: [],
            createdBy: req.user._id,
      });

      const urls = await URL.find();
      return res.render("home", { id: shortID, urls });
}

async function handleRedirect(req, res) {
      const shortId = req.params.shortId;
      const entry = await URL.findOne({ shortId });

      if (!entry) {
            return res.status(404).send("Short URL not found");
      }

      entry.visitHistory.push({ timestamp: Date.now() });
      await entry.save();

      res.redirect(entry.redirectUrl);
}

async function handleGetAnalytics(req, res) {
      const shortId = req.params.shortId;
      const result = await URL.findOne({ shortId });

      if (!result) {
            return res.status(404).json({ error: "Short URL not found" });
      }

      res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory,
      });
}

module.exports = {
      renderHomePage,
      handleGenerateNewShortUrl,
      handleRedirect,
      handleGetAnalytics,
};

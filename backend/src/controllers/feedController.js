const Feed = require("../models/Feed");
const redisClient = require("../config/redis");
const { getIO } = require("../sockets/socket");

// GET /feed
exports.getFeeds = async (req, res) => {
  try {
    const cached = await redisClient.get("feeds");

    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const feeds = await Feed.find()
      .sort({ createdAt: -1 })
      .limit(50);

    await redisClient.set("feeds", JSON.stringify(feeds), {
      EX: 60,
    });

    res.json(feeds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /feed
exports.createFeed = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const feed = await Feed.create({ message });

    // Clear cache
    await redisClient.del("feeds");

    // Emit realtime update
    getIO().emit("new_feed", feed);

    res.status(201).json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const express = require('express');
const ImageKit = require('imagekit');
require('dotenv').config();

const router = express.Router();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

router.get("/", (req, res) => {
  const authParams = imagekit.getAuthenticationParameters();
  res.send(authParams); // returns { token, expire, signature }
});

router.delete("/delete", async (req, res) => {
  const { fileId } = req.body;

  if (!fileId) {
    return res.status(400).json({ error: "Missing fileId in request body" });
  }

  try {
    const result = await imagekit.deleteFile(fileId);
    res.json({ success: true, result });
  } catch (err) {
    console.error("ImageKit deletion error:", err);
    res.status(500).json({ error: "Failed to delete image", details: err.message });
  }
});

module.exports = router;
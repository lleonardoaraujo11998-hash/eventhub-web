const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const eventController = require("../controllers/eventController");

const uploadPath = path.join(__dirname, "..", "public", "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post(
  "/events",
  upload.fields([
    { name: "banner", maxCount: 1 },
    { name: "manualFile", maxCount: 1 }
  ]),
  eventController.createEvent
);

router.get("/events", eventController.getEvents);
router.delete("/events/:id", eventController.deleteEvent);

module.exports = router;
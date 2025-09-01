import express from "express";
const router = express.Router();

// Sample notifications data
const sampleNotifications = [
  {
    title: "Club Application Approved",
    message: "Your application to join the Coding Club has been approved!",
    date: "2025-08-19",
  },
  {
    title: "Event Reminder",
    message: "Don't forget the Hackathon this Friday at 5pm.",
    date: "2025-08-18",
  },
  {
    title: "New Club Event",
    message: "Art Club is hosting a painting workshop next week.",
    date: "2025-08-17",
  },
];

// GET /api/notifications
router.get("/", (req, res) => {
  res.json({ notifications: sampleNotifications, count: sampleNotifications.length, message: "You have new notifications." });
});

export default router;

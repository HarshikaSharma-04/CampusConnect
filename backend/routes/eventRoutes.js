import express from "express";
import Event from "../Models/Event.js";
import protect from "../Middleware/auth.js";

const router = express.Router();

/* GET EVENTS (Admin Committee Only) */
router.get("/", protect, async (req, res) => {
  const events = await Event.find({ committee: req.user.committee });
  res.json(events);
});

/* ADD EVENT */
router.post("/", protect, async (req, res) => {
  const event = await Event.create({
    ...req.body,
    committee: req.user.committee,
  });
  res.status(201).json(event);
});

/* UPDATE EVENT */
router.put("/:id", protect, async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  Object.assign(event, req.body);
  await event.save();
  res.json(event);
});

/* DELETE EVENT */
router.delete("/:id", protect, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
});

/* MARK COMPLETED */
router.patch("/:id/complete", protect, async (req, res) => {
  const event = await Event.findById(req.params.id);
  event.status = "Completed";
  await event.save();
  res.json(event);
});

/* MARK NOTIFIED */
router.patch("/:id/notify", protect, async (req, res) => {
  const event = await Event.findById(req.params.id);
  event.notified = true;
  await event.save();
  res.json(event);
});

export default router;

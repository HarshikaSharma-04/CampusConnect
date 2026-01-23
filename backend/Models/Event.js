import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    venue: { type: String, required: true },
    tags: { type: String },

    committee: { type: String, required: true },

    status: {
      type: String,
      enum: ["Upcoming", "Completed"],
      default: "Upcoming",
    },

    notified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);

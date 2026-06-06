import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for the event."],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide an event description."],
    },
    venue: {
      type: String,
      required: [true, "Please provide a venue."],
    },
    date: {
      type: Date,
      required: [true, "Please provide the event date."],
    },
    maxParticipants: {
      type: Number,
      required: [true, "Please specify the maximum number of participants."],
    },
  },
  { timestamps: true },
);

export default mongoose.models.Event || mongoose.model("Event", EventSchema);

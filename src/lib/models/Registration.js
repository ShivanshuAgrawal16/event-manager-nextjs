import mongoose from "mongoose";

const RegistrationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required to register."],
    },
    studentName: {
      type: String,
      required: [true, "Please provide the student name."],
      trim: true,
    },
    contactEmail: {
      type: String,
      required: [true, "Please provide a contact email."],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },
  },
  { timestamps: true },
);

export default mongoose.models.Registration ||
  mongoose.model("Registration", RegistrationSchema);

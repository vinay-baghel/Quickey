
import mongoose, { Schema, models, model } from "mongoose";

const ReminderSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    dueDate: {
      type: String,
      required: true,
    },
    tone: {
      type: String,
      default: "Friendly",
    },
    message: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

ReminderSchema.index({ userId: 1, createdAt: -1 });

const Reminder =
  models.Reminder || model("Reminder", ReminderSchema);

export default Reminder;

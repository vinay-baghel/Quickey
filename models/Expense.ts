import mongoose, { Schema, model, models } from "mongoose";

const ExpenseSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    category: {
      type: String,
      required: true,
      enum: ["Food", "Travel", "Software", "Marketing", "Other"],
    },

    date: {
      type: String,
      required: true,
    },

    payment: {
      type: String,
      required: true,
      enum: [
        "UPI",
        "Cash",
        "Credit Card",
        "Debit Card",
        "Bank Transfer",
      ],
    },
  },
  {
    timestamps: true,
  }
);

ExpenseSchema.index({ userId: 1, date: -1 });

const Expense =
  models.Expense || model("Expense", ExpenseSchema);

export default Expense;
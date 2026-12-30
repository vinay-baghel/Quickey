import mongoose, { Schema, model, models } from "mongoose";

const InvoiceItemSchema = new Schema(
  {
    id: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const InvoiceSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },

    business: {
      type: String,
      required: true,
      trim: true,
    },
    businessEmail: String,
    businessAddress: String,

    customer: {
      type: String,
      required: true,
      trim: true,
    },
    email: String,
    customerAddress: String,

    invoiceNumber: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: String,
      required: true,
    },
    dueDate: String,

    currency: {
      type: String,
      enum: ["INR", "USD", "EUR", "GBP"],
      default: "INR",
    },

    status: {
      type: String,
      enum: ["Paid", "Unpaid"],
      default: "Unpaid",
    },

    items: {
      type: [InvoiceItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "At least one invoice item is required.",
      },
    },

    tax: {
      type: Number,
      default: 18,
      min: 0,
      max: 100,
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    notes: {
      type: String,
      default: "",
    },

    paymentInstructions: {
      type: String,
      default: "",
    },

    logo: {
      type: String,
      default: null,
    },

    logoFormat: {
      type: String,
      enum: ["PNG", "JPEG"],
      default: "PNG",
    },

    subtotal: {
      type: Number,
      required: true,
    },

    discountAmount: {
      type: Number,
      required: true,
    },

    taxAmount: {
      type: Number,
      required: true,
    },

    total: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

InvoiceSchema.index({ userId: 1, createdAt: -1 });

const Invoice =
  models.Invoice || model("Invoice", InvoiceSchema);

export default Invoice;

import mongoose, { Schema, models, model } from "mongoose";

const BusinessProfileSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    businessName: {
      type: String,
      default: "",
      trim: true,
    },
    businessEmail: {
      type: String,
      default: "",
      trim: true,
    },
    businessAddress: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const BusinessProfile =
  models.BusinessProfile ||
  model("BusinessProfile", BusinessProfileSchema);

export default BusinessProfile;

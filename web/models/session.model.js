import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    shop: {
      type: String,
      required: true, 
    },
    state: {
      type: String,
      required: true,
    },
    isOnline: {
      type: Boolean,
      required: true,
    },
    scope: {
      type: String,
    },
    accessToken: {
      type: String,
    },
    expires: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model("ShopifySession", sessionSchema);

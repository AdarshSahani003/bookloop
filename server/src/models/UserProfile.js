import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    avatarUrl: { type: String, default: "" },
    location: { type: String, default: "" },
    bio: { type: String, default: "" },
    credits: { type: Number, default: 3 },
    isSuspended: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("UserProfile", userProfileSchema);

import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true },
    condition: { type: String, default: "Good", trim: true },
    description: { type: String, required: true, trim: true },
    photos: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    reviewStatus: {
      type: String,
      enum: ["pending_review", "available", "borrowed", "rejected"],
      default: "pending_review"
    },
    currentBorrower: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);

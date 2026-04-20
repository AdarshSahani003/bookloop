import mongoose from "mongoose";

const borrowRequestSchema = new mongoose.Schema(
  {
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    borrower: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["pending", "accepted", "declined", "returned"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("BorrowRequest", borrowRequestSchema);

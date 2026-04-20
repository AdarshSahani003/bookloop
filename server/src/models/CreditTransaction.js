import mongoose from "mongoose";

const creditTransactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    type: {
      type: String,
      enum: ["borrow", "lend_reward", "return_reward", "admin_adjustment", "subscription"],
      required: true
    },
    description: { type: String, required: true },
    relatedBook: { type: mongoose.Schema.Types.ObjectId, ref: "Book", default: null },
    relatedBorrowRequest: { type: mongoose.Schema.Types.ObjectId, ref: "BorrowRequest", default: null }
  },
  { timestamps: true }
);

export default mongoose.model("CreditTransaction", creditTransactionSchema);

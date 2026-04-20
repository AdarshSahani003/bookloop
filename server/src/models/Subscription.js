import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    plan: { type: String, enum: ["free", "premium"], default: "free" },
    status: { type: String, enum: ["inactive", "active", "past_due", "canceled"], default: "inactive" },
    provider: { type: String, default: "stripe" },
    providerCustomerId: { type: String, default: "" },
    providerSubscriptionId: { type: String, default: "" },
    renewsAt: { type: Date, default: null },
    isPremiumUnlocked: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);

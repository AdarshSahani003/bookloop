import Book from "../models/Book.js";
import CreditTransaction from "../models/CreditTransaction.js";
import Subscription from "../models/Subscription.js";
import User from "../models/User.js";
import UserProfile from "../models/UserProfile.js";
import { addCredits } from "../services/creditService.js";
import { ApiError } from "../utils/apiError.js";

export async function getDashboard(req, res) {
  const [pendingBooks, allBooks, users, profiles, subscriptions] = await Promise.all([
    Book.find({ reviewStatus: "pending_review" }).populate("owner", "fullName email").sort({ createdAt: -1 }).lean(),
    Book.find({}).populate("owner", "fullName email").sort({ createdAt: -1 }).lean(),
    User.find({}).sort({ createdAt: -1 }).lean(),
    UserProfile.find({}).populate("user", "fullName email role").lean(),
    Subscription.find({}).populate("user", "fullName email").lean()
  ]);

  res.json({ pendingBooks, allBooks, users, profiles, subscriptions });
}

export async function reviewBook(req, res) {
  const { status } = req.body;
  if (!["available", "rejected"].includes(status)) {
    throw new ApiError(400, "Invalid review status");
  }

  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { reviewStatus: status },
    { new: true }
  );

  if (!book) throw new ApiError(404, "Book not found");
  res.json({ book });
}

export async function toggleFeatured(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) throw new ApiError(404, "Book not found");

  book.isFeatured = !book.isFeatured;
  await book.save();

  res.json({ book });
}

export async function toggleSuspended(req, res) {
  const profile = await UserProfile.findOne({ user: req.params.userId });
  if (!profile) throw new ApiError(404, "Profile not found");

  profile.isSuspended = !profile.isSuspended;
  await profile.save();

  res.json({ profile });
}

export async function adjustCredits(req, res) {
  const { amount, description } = req.body;
  if (!amount || Number.isNaN(Number(amount))) {
    throw new ApiError(400, "A numeric amount is required");
  }

  await addCredits({
    userId: req.params.userId,
    amount: Number(amount),
    type: "admin_adjustment",
    description: description || "Admin credit adjustment"
  });

  const profile = await UserProfile.findOne({ user: req.params.userId });
  const transactions = await CreditTransaction.find({ user: req.params.userId })
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();

  res.json({ profile, transactions });
}

export async function updateSubscription(req, res) {
  const { plan, status, isPremiumUnlocked } = req.body;
  const subscription = await Subscription.findOne({ user: req.params.userId });
  if (!subscription) throw new ApiError(404, "Subscription not found");

  if (plan) subscription.plan = plan;
  if (status) subscription.status = status;
  if (typeof isPremiumUnlocked === "boolean") {
    subscription.isPremiumUnlocked = isPremiumUnlocked;
  }

  await subscription.save();
  res.json({ subscription });
}

import bcrypt from "bcryptjs";
import User from "../models/User.js";
import UserProfile from "../models/UserProfile.js";
import Subscription from "../models/Subscription.js";
import env from "../config/env.js";

export async function seedAdminUser() {
  if (!env.adminEmailSeed || !env.adminPasswordSeed) return;

  const existing = await User.findOne({ email: env.adminEmailSeed.toLowerCase() });
  if (existing) return;

  const passwordHash = await bcrypt.hash(env.adminPasswordSeed, 10);
  const user = await User.create({
    fullName: "Admin",
    email: env.adminEmailSeed.toLowerCase(),
    passwordHash,
    role: "admin"
  });

  await UserProfile.create({
    user: user._id,
    credits: 5,
    isSuspended: false
  });

  await Subscription.create({
    user: user._id,
    plan: "premium",
    status: "active",
    provider: env.paymentProvider,
    isPremiumUnlocked: true
  });
}

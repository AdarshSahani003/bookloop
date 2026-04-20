import bcrypt from "bcryptjs";
import User from "../models/User.js";
import UserProfile from "../models/UserProfile.js";
import Subscription from "../models/Subscription.js";
import { ApiError } from "../utils/apiError.js";
import { signToken } from "../utils/jwt.js";

function normalizeUser(user, profile, subscription) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    profile: {
      avatarUrl: profile?.avatarUrl || "",
      location: profile?.location || "",
      bio: profile?.bio || "",
      credits: profile?.credits ?? 0,
      isSuspended: profile?.isSuspended ?? false
    },
    subscription: subscription
      ? {
          plan: subscription.plan,
          status: subscription.status,
          isPremiumUnlocked: subscription.isPremiumUnlocked
        }
      : {
          plan: "free",
          status: "inactive",
          isPremiumUnlocked: false
        }
  };
}

export async function register(req, res) {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    throw new ApiError(400, "Full name, email, and password are required");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    passwordHash
  });
  const profile = await UserProfile.create({ user: user._id });
  const subscription = await Subscription.create({
    user: user._id,
    plan: "free",
    status: "inactive",
    provider: "stripe"
  });

  const token = signToken({ userId: user._id.toString(), role: user.role });
  res.status(201).json({
    token,
    user: normalizeUser(user, profile, subscription)
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isValid = await bcrypt.compare(password || "", user.passwordHash);
  if (!isValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const [profile, subscription] = await Promise.all([
    UserProfile.findOne({ user: user._id }),
    Subscription.findOne({ user: user._id })
  ]);

  const token = signToken({ userId: user._id.toString(), role: user.role });
  res.json({
    token,
    user: normalizeUser(user, profile, subscription)
  });
}

export async function me(req, res) {
  const [profile, subscription] = await Promise.all([
    UserProfile.findOne({ user: req.user._id }),
    Subscription.findOne({ user: req.user._id })
  ]);

  res.json({
    user: normalizeUser(req.user, profile, subscription)
  });
}

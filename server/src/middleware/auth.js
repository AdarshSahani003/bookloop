import User from "../models/User.js";
import UserProfile from "../models/UserProfile.js";
import { ApiError } from "../utils/apiError.js";
import { verifyToken } from "../utils/jwt.js";

export async function requireAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return next(new ApiError(401, "Authentication required"));
  }

  try {
    const payload = verifyToken(token);
    const user = await User.findById(payload.userId).lean();

    if (!user) {
      return next(new ApiError(401, "Invalid token"));
    }

    const profile = await UserProfile.findOne({ user: user._id }).lean();
    req.user = {
      ...user,
      profile
    };
    return next();
  } catch {
    return next(new ApiError(401, "Invalid token"));
  }
}

export function requireAdmin(req, _res, next) {
  if (!req.user || req.user.role !== "admin") {
    return next(new ApiError(403, "Admin access required"));
  }
  return next();
}

export function requireActiveUser(req, _res, next) {
  if (req.user?.profile?.isSuspended) {
    return next(new ApiError(403, "Suspended users cannot perform this action"));
  }
  return next();
}

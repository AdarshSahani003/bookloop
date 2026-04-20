import CreditTransaction from "../models/CreditTransaction.js";
import UserProfile from "../models/UserProfile.js";

export async function addCredits({ userId, amount, type, description, relatedBook = null, relatedBorrowRequest = null }) {
  await UserProfile.findOneAndUpdate({ user: userId }, { $inc: { credits: amount } });
  await CreditTransaction.create({
    user: userId,
    amount,
    type,
    description,
    relatedBook,
    relatedBorrowRequest
  });
}

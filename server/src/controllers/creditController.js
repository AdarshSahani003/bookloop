import CreditTransaction from "../models/CreditTransaction.js";

export async function getTransactions(req, res) {
  const transactions = await CreditTransaction.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean();

  res.json({ transactions });
}

import Book from "../models/Book.js";
import BorrowRequest from "../models/BorrowRequest.js";
import UserProfile from "../models/UserProfile.js";
import env from "../config/env.js";
import { ApiError } from "../utils/apiError.js";
import { addCredits } from "../services/creditService.js";

export async function createBorrowRequest(req, res) {
  const { bookId, message } = req.body;

  const [book, borrowerProfile] = await Promise.all([
    Book.findById(bookId),
    UserProfile.findOne({ user: req.user._id })
  ]);

  if (!book) throw new ApiError(404, "Book not found");
  if (book.owner.toString() === req.user._id.toString()) {
    throw new ApiError(400, "You cannot borrow your own book");
  }
  if (book.reviewStatus !== "available") {
    throw new ApiError(400, "Book is not available for borrowing");
  }
  if ((borrowerProfile?.credits ?? 0) < env.borrowCreditCost) {
    throw new ApiError(400, "Not enough credits to borrow this book");
  }

  const existing = await BorrowRequest.findOne({
    book: book._id,
    borrower: req.user._id,
    status: { $in: ["pending", "accepted"] }
  });
  if (existing) {
    throw new ApiError(409, "Borrow request already exists for this book");
  }

  const borrowRequest = await BorrowRequest.create({
    book: book._id,
    borrower: req.user._id,
    owner: book.owner,
    message
  });

  res.status(201).json({ borrowRequest });
}

export async function respondToBorrowRequest(req, res) {
  const { status } = req.body;
  const borrowRequest = await BorrowRequest.findById(req.params.id).populate("book");

  if (!borrowRequest) throw new ApiError(404, "Borrow request not found");
  if (borrowRequest.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Only the owner can respond to this request");
  }
  if (!["accepted", "declined", "returned"].includes(status)) {
    throw new ApiError(400, "Invalid status");
  }

  borrowRequest.status = status;
  await borrowRequest.save();

  if (status === "accepted") {
    await Book.findByIdAndUpdate(borrowRequest.book._id, {
      reviewStatus: "borrowed",
      currentBorrower: borrowRequest.borrower
    });
    await addCredits({
      userId: borrowRequest.borrower,
      amount: -env.borrowCreditCost,
      type: "borrow",
      description: `Borrowed "${borrowRequest.book.title}"`,
      relatedBook: borrowRequest.book._id,
      relatedBorrowRequest: borrowRequest._id
    });
    await addCredits({
      userId: borrowRequest.owner,
      amount: env.lendCreditReward,
      type: "lend_reward",
      description: `Lent "${borrowRequest.book.title}"`,
      relatedBook: borrowRequest.book._id,
      relatedBorrowRequest: borrowRequest._id
    });
  }

  if (status === "returned") {
    await Book.findByIdAndUpdate(borrowRequest.book._id, {
      reviewStatus: "available",
      currentBorrower: null
    });
    if (env.returnCreditReward > 0) {
      await addCredits({
        userId: borrowRequest.borrower,
        amount: env.returnCreditReward,
        type: "return_reward",
        description: `Returned "${borrowRequest.book.title}"`,
        relatedBook: borrowRequest.book._id,
        relatedBorrowRequest: borrowRequest._id
      });
    }
  }

  res.json({ borrowRequest });
}

export async function listBorrowRequests(req, res) {
  const requests = await BorrowRequest.find({
    $or: [{ borrower: req.user._id }, { owner: req.user._id }]
  })
    .populate("book", "title photos reviewStatus")
    .populate("borrower owner", "fullName email")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ requests });
}

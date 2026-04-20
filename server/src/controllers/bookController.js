import Book from "../models/Book.js";
import BorrowRequest from "../models/BorrowRequest.js";
import UserProfile from "../models/UserProfile.js";
import { ApiError } from "../utils/apiError.js";

function buildBookQuery({ q, genre, featured, mine, userId }) {
  const query = {};

  if (mine && userId) {
    query.owner = userId;
  } else {
    query.reviewStatus = "available";
  }

  if (q) {
    query.$or = [
      { title: { $regex: q, $options: "i" } },
      { author: { $regex: q, $options: "i" } },
      { genre: { $regex: q, $options: "i" } }
    ];
  }

  if (genre) query.genre = genre;
  if (featured === "true") query.isFeatured = true;

  return query;
}

export async function listBooks(req, res) {
  const query = buildBookQuery({
    q: req.query.q,
    genre: req.query.genre,
    featured: req.query.featured,
    mine: req.query.mine === "true",
    userId: req.user?._id
  });

  const books = await Book.find(query)
    .populate("owner", "fullName email")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ books });
}

export async function getBook(req, res) {
  const book = await Book.findById(req.params.id)
    .populate("owner", "fullName email")
    .populate("currentBorrower", "fullName email")
    .lean();

  if (!book) throw new ApiError(404, "Book not found");

  const activeRequest = req.user
    ? await BorrowRequest.findOne({
        book: book._id,
        borrower: req.user._id,
        status: { $in: ["pending", "accepted"] }
      }).lean()
    : null;

  res.json({ book, activeRequest });
}

export async function createBook(req, res) {
  const { title, author, genre, condition, description, photos = [] } = req.body;

  if (!title || !author || !genre || !description) {
    throw new ApiError(400, "Title, author, genre, and description are required");
  }

  const book = await Book.create({
    owner: req.user._id,
    title,
    author,
    genre,
    condition,
    description,
    photos,
    reviewStatus: "pending_review"
  });

  res.status(201).json({ book });
}

export async function getShelf(req, res) {
  const [ownedBooks, borrowedRequests, incomingRequests, profile] = await Promise.all([
    Book.find({ owner: req.user._id }).sort({ createdAt: -1 }).lean(),
    BorrowRequest.find({
      borrower: req.user._id,
      status: { $in: ["accepted", "returned"] }
    })
      .populate("book")
      .sort({ createdAt: -1 })
      .lean(),
    BorrowRequest.find({ owner: req.user._id })
      .populate("book borrower", "title fullName email")
      .sort({ createdAt: -1 })
      .lean(),
    UserProfile.findOne({ user: req.user._id }).lean()
  ]);

  res.json({
    ownedBooks,
    borrowedBooks: borrowedRequests,
    incomingRequests,
    profile
  });
}

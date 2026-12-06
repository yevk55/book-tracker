import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function ReviewsDao() {
  function findReviewById(reviewId) {
    return model.findById(reviewId);
  }
  function findReviewsForBook(bookId) {
    return model.find({ book: bookId }).populate("user", "-email -phone");
  }
  function findReviewsForBooks(bookIds) {
    return model
      .find({ book: { $in: bookIds } })
      .sort({ createdAt: -1 })
      .populate("user", "-email -phone")
      .populate("book");
  }
  function findReviewsForUser(userId) {
    return model.find({ user: userId }).populate("book");
  }
  function createReview(review) {
    const newReview = { ...review, _id: uuidv4() };
    return model.create(newReview);
  }
  function updateReview(reviewId, reviewUpdates) {
    return model.updateOne({ _id: reviewId }, { $set: reviewUpdates });
  }
  function deleteReview(reviewId) {
    return model.deleteOne({ _id: reviewId });
  }
  function deleteReviewsForUser(userId) {
    return model.deleteMany({ user: userId });
  }
  function findLatestReviews(limit) {
    return model
      .find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("user", "-email -phone")
      .populate("book");
  }
  return {
    findReviewById, findReviewsForBook, findReviewsForBooks, findReviewsForUser,
    createReview, updateReview, deleteReview,
    findLatestReviews, deleteReviewsForUser,
  };
}

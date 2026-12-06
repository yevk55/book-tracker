import ReviewsDao from "./dao";
import BooksDao from "../Books/dao";

export default function ReviewRoutes(app) {
  const dao = ReviewsDao();
  const booksDao = BooksDao();

  const findReviewsForBook = async (req, res) => {
    const { bookId } = req.params;
    const reviews = await dao.findReviewsForBook(bookId);
    res.json(reviews);
  };

  const findReviewsForUser = async (req, res) => {
    const { uid } = req.params;
    const reviews = await dao.findReviewsForUser(uid);
    res.json(reviews);
  };

  // Reviews of every book this author claimed, newest first.
  const findReviewsForClaimedBooks = async (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const books = await booksDao.findBooksClaimedBy(uid);
    const reviews = await dao.findReviewsForBooks(books.map((book) => book._id));
    res.json(reviews);
  };

  const createReviewForBook = async (req, res) => {
    const { bookId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const created = await dao.createReview({
      ...req.body,
      book: bookId,
      user: currentUser._id,
    });
    res.json(created);
  };

  const updateReview = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const review = await dao.findReviewById(req.params.reviewId);
    if (!review) {
      res.sendStatus(404);
      return;
    }
    if (review.user !== currentUser._id) {
      res.status(403).json({ message: "You can only edit your own reviews" });
      return;
    }
    // Only the rating and text can change, not who wrote it or which book.
    const { rating, text } = req.body;
    const status = await dao.updateReview(req.params.reviewId, { rating, text });
    res.send(status);
  };

  const deleteReview = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const review = await dao.findReviewById(req.params.reviewId);
    if (!review) {
      res.sendStatus(404);
      return;
    }
    if (review.user !== currentUser._id && currentUser.role !== "ADMIN") {
      res.status(403).json({ message: "You can only delete your own reviews" });
      return;
    }
    const status = await dao.deleteReview(req.params.reviewId);
    res.send(status);
  };

  const findLatestReviews = async (req, res) => {
    const latest = Number(req.query.latest);
    const reviews = await dao.findLatestReviews(latest);
    res.json(reviews);
  };

  app.get("/api/books/:bookId/reviews", findReviewsForBook);
  app.post("/api/books/:bookId/reviews", createReviewForBook);
  app.get("/api/users/:uid/reviews", findReviewsForUser);
  app.get("/api/users/:uid/claimed-books/reviews", findReviewsForClaimedBooks);
  app.put("/api/reviews/:reviewId", updateReview);
  app.delete("/api/reviews/:reviewId", deleteReview);
  app.get("/api/reviews", findLatestReviews);
}

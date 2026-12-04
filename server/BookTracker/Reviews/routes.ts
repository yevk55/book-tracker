import ReviewsDao from "./dao";

export default function ReviewRoutes(app) {
  const dao = ReviewsDao();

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
    const status = await dao.updateReview(
      req.params.reviewId,
      req.body,
    );
    res.send(status);
  };

  const deleteReview = async (req, res) => {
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
  app.put("/api/reviews/:reviewId", updateReview);
  app.delete("/api/reviews/:reviewId", deleteReview);
  app.get("/api/reviews", findLatestReviews);
}

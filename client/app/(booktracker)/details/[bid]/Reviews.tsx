"use client";

import { useEffect } from "react";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../../books/client";
import type { CachedBook } from "../../books/client";
import { useReviewsStore, type Review } from "../../store/reviewsStore";
import ReviewForm from "./ReviewForm";
import ReviewItem from "./ReviewItem";

export default function Reviews({ book }: { book: CachedBook }) {
  const { currentUser } = useAccountContext();
  const reviews = useReviewsStore((state) => state.reviews);
  const setReviews = useReviewsStore((state) => state.setReviews);
  const addReview = useReviewsStore((state) => state.addReview);
  const deleteReview = useReviewsStore((state) => state.deleteReview);
  const updateReview = useReviewsStore((state) => state.updateReview);
  useEffect(() => {
    const load = async () => {
      setReviews(await client.findReviewsForBook(book._id));
    };
    load();
  }, [book._id, setReviews]);
  const onAddReview = async (rating: number, text: string) => {
    if (!currentUser) return;
    await client.saveBook(book);
    const created = await client.createReviewForBook(book._id, {
      rating,
      text,
    });
    addReview({ ...created, user: currentUser });
  };
  const onRemoveReview = async (reviewId: string) => {
    await client.deleteReview(reviewId);
    deleteReview(reviewId);
  };
  const onUpdateReview = async (review: Review) => {
    await client.updateReview({
      _id: review._id,
      rating: review.rating,
      text: review.text,
    });
    updateReview(review);
  };

  return (
    <div id="wd-reviews" className="mt-8">
      <h2 className="mb-2 text-xl font-semibold">Reviews</h2>
      <ReviewForm onAddReview={onAddReview} />
      {reviews.length === 0 ? (
        <p id="wd-reviews-empty" className="m-0 text-stone-500">
          No reviews yet.
        </p>
      ) : (
        <ul id="wd-review-list" className="m-0 list-none p-0">
          {reviews.map((review) => (
            <ReviewItem key={review._id} review={review}
              onRemoveReview={onRemoveReview} onUpdateReview={onUpdateReview} />
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import * as client from "../books/client";
import type { Review } from "../store/reviewsStore";
import ReviewCard from "../ReviewCard";

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const load = async () => {
      setReviews(await client.findLatestReviews(20));
    };
    load();
  }, []);

  const onDelete = async (reviewId: string) => {
    if (!reviews) return;
    await client.deleteReview(reviewId);
    setReviews(reviews.filter((r) => r._id !== reviewId));
  };

  if (!reviews) return <p className="m-0 text-stone-500">Loading…</p>;
  if (reviews.length === 0) return <p className="m-0 text-stone-500">No reviews yet.</p>;
  return (
    <ul id="wd-admin-reviews" className="m-0 list-none p-0">
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} onDelete={() => onDelete(review._id)} />
      ))}
    </ul>
  );
}

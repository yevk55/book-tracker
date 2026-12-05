"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../../books/client";
import type { Review } from "../../store/reviewsStore";

export default function ProfileReviews({ userId }: { userId: string }) {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      setReviews(await client.findReviewsForUser(userId));
    };
    void fetchReviews();
  }, [userId]);

  if (!reviews) return <p className="m-0 text-stone-500">Loading…</p>;
  if (reviews.length === 0) return <p className="m-0 text-stone-500">No reviews yet</p>;
  return (
    <ul id="wd-profile-reviews" className="m-0 list-none p-0">
      {reviews.map((review) => {
        // review.book is the full book after populate, or just the id.
        const book = review.book && typeof review.book !== "string" ? review.book : null;
        const bookId = book ? book._id : String(review.book);
        const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
        return (
          <li
            key={review._id}
            className="wd-profile-review mb-3 rounded border border-stone-300 bg-white p-3"
          >
            <Link
              href={`/details/${bookId}`}
              className="wd-profile-review-book font-semibold hover:underline"
            >
              {book?.title ?? "Unknown book"}
            </Link>
            <p className="m-0 text-amber-600">{stars}</p>
            {review.text && (
              <p className="m-0 mt-1 whitespace-pre-line">{review.text}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

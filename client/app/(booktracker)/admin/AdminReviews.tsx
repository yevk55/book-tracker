"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTrash } from "react-icons/fa";
import * as client from "../books/client";
import type { Review } from "../store/reviewsStore";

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
      {reviews.map((review) => {
        // user and book are full objects after populate.
        const reviewer = typeof review.user === "string" ? null : review.user;
        const book = typeof review.book === "string" ? null : review.book;
        return (
          <li key={review._id} className="mb-3 rounded border border-stone-300 bg-white p-3">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <Link href={`/profile/${reviewer?._id}`} className="font-semibold hover:underline">
                {reviewer?.username}
              </Link>
              <span className="text-stone-500">reviewed</span>
              <Link href={`/details/${book?._id}`} className="font-semibold italic hover:underline">
                {book?.title}
              </Link>
              <FaTrash
                onClick={() => onDelete(review._id)}
                className="ms-auto cursor-pointer self-center text-red-600"
                title="Delete review"
              />
            </div>
            <p className="m-0 text-amber-600">
              {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
            </p>
            {review.text && <p className="m-0 mt-1 whitespace-pre-line">{review.text}</p>}
          </li>
        );
      })}
    </ul>
  );
}

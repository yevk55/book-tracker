"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../books/client";
import type { Review } from "../store/reviewsStore";

export default function AuthorReviews() {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const load = async () => {
      setReviews(await client.findMyBooksReviews());
    };
    load();
  }, []);

  return (
    <>
      <h2 className="mt-8 mb-2 text-xl font-semibold">
        Reviews of your books ({reviews?.length ?? 0})
      </h2>
      <hr className="mb-4" />
      {!reviews ? (
        <p className="m-0 text-stone-500">Loading…</p>
      ) : reviews.length === 0 ? (
        <p className="m-0 text-stone-500">No reviews of your books yet.</p>
      ) : (
        <ul id="wd-author-reviews" className="m-0 list-none p-0">
          {reviews.map((review) => {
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
                </div>
                <p className="m-0 text-amber-600">
                  {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                </p>
                {review.text && <p className="m-0 mt-1 whitespace-pre-line">{review.text}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

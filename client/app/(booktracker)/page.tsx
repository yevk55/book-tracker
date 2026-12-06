"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAccountContext } from "./account/AccountContext";
import * as client from "./books/client";
import type { Review } from "./store/reviewsStore";
import CurrentlyReading from "./CurrentlyReading";

export default function Home() {
  const { currentUser } = useAccountContext();
  const [latestReviews, setLatestReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const fetchLatestReviews = async () => {
      setLatestReviews(await client.findLatestReviews(5));
    };
    void fetchLatestReviews();
  }, []);

  return (
    <div id="wd-home" className="mx-auto max-w-4xl">
      <h1 id="wd-home-title" className="m-0 text-3xl font-semibold">
        Book Tracker
      </h1>
      <p className="m-0 mt-2 text-stone-600">
        Search for books, track what you want to read, are reading and have read, and see what
        other readers think.
      </p>
      {currentUser && (
        <>
          <h2 className="mt-8 mb-2 text-xl font-semibold">Currently reading</h2>
          <CurrentlyReading />
        </>
      )}

      <h2 className="mt-8 mb-2 text-xl font-semibold">Latest reviews</h2>
      {!latestReviews ? (
        <p className="m-0 text-stone-500">Loading…</p>
      ) : latestReviews.length === 0 ? (
        <p className="m-0 text-stone-500">No reviews yet.</p>
      ) : (
        <ul id="wd-latest-reviews" className="m-0 list-none p-0">
          {latestReviews.map((review) => {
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
    </div>
  );
}

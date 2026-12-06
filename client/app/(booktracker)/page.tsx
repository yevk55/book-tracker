"use client";

import { useEffect, useState } from "react";
import { useAccountContext } from "./account/AccountContext";
import * as client from "./books/client";
import type { Review } from "./store/reviewsStore";
import Welcome from "./Welcome";
import CurrentlyReading from "./CurrentlyReading";
import FollowingReviews from "./FollowingReviews";
import ReviewCard from "./ReviewCard";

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
      {currentUser ? (
        <>
          <h1 id="wd-home-greeting" className="m-0 mb-6 text-3xl font-semibold">
            Welcome back, {currentUser.firstName || currentUser.username}
          </h1>
          <h2 className="m-0 mb-2 text-xl font-semibold">Currently reading</h2>
          <CurrentlyReading />
          <h2 className="mt-8 mb-2 text-xl font-semibold">From people you follow</h2>
          <FollowingReviews />
        </>
      ) : (
        <Welcome />
      )}

      <h2 className="mt-8 mb-2 text-xl font-semibold">Latest reviews</h2>
      {!latestReviews ? (
        <p className="m-0 text-stone-500">Loading…</p>
      ) : latestReviews.length === 0 ? (
        <p className="m-0 text-stone-500">No reviews yet.</p>
      ) : (
        <ul id="wd-latest-reviews" className="m-0 list-none p-0">
          {latestReviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import * as accountClient from "./account/client";
import * as booksClient from "./books/client";
import type { User } from "./account/AccountContext";
import type { Review } from "./store/reviewsStore";
import ReviewCard from "./ReviewCard";

// Gets the 5 newest reviews written by the people the logged-in user follows.
const findFollowingReviews = async () => {
  const following: User[] = await accountClient.findFollowing("current");
  const lists: Review[][] = await Promise.all(
    following.map((user) => booksClient.findReviewsForUser(user._id)),
  );
  const reviews = lists
    .flat()
    // These reviews only have the reviewer's id, so put the followed user back in.
    .map((review) => ({
      ...review,
      user: following.find((user) => user._id === review.user) ?? review.user,
    }))
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
    .slice(0, 5);
  return { followsAnyone: following.length > 0, reviews };
};

export default function FollowingReviews() {
  const [result, setResult] = useState<{ followsAnyone: boolean; reviews: Review[] } | null>(
    null,
  );

  useEffect(() => {
    const fetchReviews = async () => {
      setResult(await findFollowingReviews());
    };
    void fetchReviews();
  }, []);

  if (!result) return <p className="m-0 text-stone-500">Loading…</p>;
  if (!result.followsAnyone) {
    return <p className="m-0 text-stone-500">Follow readers to see their reviews here.</p>;
  }
  if (result.reviews.length === 0) {
    return <p className="m-0 text-stone-500">People you follow haven&apos;t written reviews yet.</p>;
  }
  return (
    <ul id="wd-following-reviews" className="m-0 list-none p-0">
      {result.reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </ul>
  );
}

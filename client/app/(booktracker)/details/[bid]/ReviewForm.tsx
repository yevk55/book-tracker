"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccountContext } from "../../account/AccountContext";

export default function ReviewForm({
  onAddReview,
}: {
  onAddReview: (rating: number, text: string) => Promise<void>;
}) {
  const { currentUser } = useAccountContext();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  if (!currentUser) {
    return (
      <Link href="/login" id="wd-review-login-link" className="mb-4 inline-block text-emerald-800 hover:underline">
        Log in to write a review
      </Link>
    );
  }

  const onPost = async () => {
    await onAddReview(rating, text);
    setRating(5);
    setText("");
  };

  return (
    <div id="wd-review-form" className="mb-6 flex flex-col gap-2 rounded border border-stone-300 bg-white p-3">
      <label htmlFor="wd-review-rating" className="text-sm font-medium">
        Your rating
      </label>
      <select
        id="wd-review-rating"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="self-start rounded border border-stone-300 bg-white px-3 py-1.5"
      >
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {"★".repeat(n)} ({n})
          </option>
        ))}
      </select>
      <textarea
        id="wd-review-text"
        placeholder="What did you think?"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <button
        type="button"
        onClick={onPost}
        id="wd-review-post-btn"
        className="cursor-pointer self-start rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
      >
        Post review
      </button>
    </div>
  );
}

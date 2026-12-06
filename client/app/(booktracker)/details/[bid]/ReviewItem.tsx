"use client";

import Link from "next/link";
import { FaTrash } from "react-icons/fa";
import { useAccountContext } from "../../account/AccountContext";
import { useReviewsStore, type Review } from "../../store/reviewsStore";
import ReviewControlButtons from "./ReviewControlButtons";

export default function ReviewItem({
  review,
  onRemoveReview,
  onUpdateReview,
}: {
  review: Review;
  onRemoveReview: (reviewId: string) => void;
  onUpdateReview: (review: Review) => void;
}) {
  const { currentUser } = useAccountContext();
  const updateReview = useReviewsStore((state) => state.updateReview);
  // review.user is the full user after populate, or just the id.
  const reviewer = typeof review.user === "string" ? null : review.user;
  const reviewerId = typeof review.user === "string" ? review.user : review.user._id;
  const isMine = currentUser?._id === reviewerId;
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  return (
    <li className="wd-review mb-3 rounded border border-stone-300 bg-white p-3">
      <div className="flex items-center justify-between">
        <Link
          href={`/profile/${reviewerId}`}
          className="wd-review-user font-semibold hover:underline"
        >
          {reviewer?.username ?? "Unknown reader"}
        </Link>
        {isMine && !review.editing && (
          <ReviewControlButtons reviewId={review._id} onRemoveReview={onRemoveReview} />
        )}
        {/* Admins can remove anyone's review, but only edit their own. */}
        {!isMine && currentUser?.role === "ADMIN" && (
          <FaTrash
            className="wd-review-admin-delete-btn cursor-pointer text-red-600"
            onClick={() => onRemoveReview(review._id)}
            title="Delete review"
          />
        )}
      </div>
      {review.editing ? (
        <div className="mt-2 flex flex-col gap-2">
          <select
            value={review.rating}
            onChange={(e) => updateReview({ ...review, rating: Number(e.target.value) })}
            className="wd-review-edit-rating self-start rounded border border-stone-300 bg-white px-3 py-1.5"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {"★".repeat(n)} ({n})
              </option>
            ))}
          </select>
          <textarea
            rows={3}
            defaultValue={review.text}
            onChange={(e) => updateReview({ ...review, text: e.target.value })}
            className="wd-review-edit-text rounded border border-stone-300 px-3 py-1.5"
          />
          <button
            type="button"
            onClick={() => onUpdateReview({ ...review, editing: false })}
            className="wd-review-save-btn cursor-pointer self-start rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <p className="wd-review-stars m-0 text-amber-600">{stars}</p>
          {review.text && (
            <p className="wd-review-text m-0 mt-1 whitespace-pre-line">{review.text}</p>
          )}
        </>
      )}
    </li>
  );
}

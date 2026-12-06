import Link from "next/link";
import { FaTrash } from "react-icons/fa";
import type { Review } from "./store/reviewsStore";

export default function ReviewCard({
  review,
  onDelete,
}: {
  review: Review;
  // Only the Admin page passes this, to show a Delete button.
  onDelete?: () => void;
}) {
  // user and book are full objects after populate, or just ids.
  const reviewer = review.user && typeof review.user !== "string" ? review.user : null;
  const book = review.book && typeof review.book !== "string" ? review.book : null;
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  const date = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <li className="wd-review-card mb-3 rounded border border-stone-300 bg-white p-3">
      <div className="flex flex-wrap items-baseline gap-x-2">
        {reviewer ? (
          <Link
            href={`/profile/${reviewer._id}`}
            className="wd-review-card-user font-semibold hover:underline"
          >
            {reviewer.username}
          </Link>
        ) : (
          <span className="font-semibold">Unknown reader</span>
        )}
        <span className="text-stone-500">reviewed</span>
        {book ? (
          <Link
            href={`/details/${book._id}`}
            className="wd-review-card-book font-semibold italic hover:underline"
          >
            {book.title}
          </Link>
        ) : (
          <span className="italic">Unknown book</span>
        )}
        <span className="wd-review-card-date ms-auto text-xs text-stone-500">{date}</span>
        {onDelete && (
          <FaTrash
            onClick={onDelete}
            className="wd-review-card-delete cursor-pointer self-center text-red-600"
            title="Delete review"
          />
        )}
      </div>
      <p className="m-0 text-amber-600">{stars}</p>
      {review.text && <p className="m-0 mt-1 whitespace-pre-line">{review.text}</p>}
    </li>
  );
}

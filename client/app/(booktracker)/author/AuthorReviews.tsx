"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "../books/client";
import type { CachedBook } from "../books/client";
import type { Review } from "../store/reviewsStore";

// Gets the reviews of all these books, newest first.
const findReviewsOfBooks = async (books: CachedBook[]) => {
  const lists: Review[][] = await Promise.all(
    books.map((book) => client.findReviewsForBook(book._id)),
  );
  return (
    lists
      // These reviews only have the book's id, so put the book back in.
      .flatMap((reviews, i) => reviews.map((review) => ({ ...review, book: books[i] })))
      .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
  );
};

export default function AuthorReviews({ books }: { books: CachedBook[] }) {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const load = async () => {
      setReviews(await findReviewsOfBooks(books));
    };
    load();
  }, [books]);

  if (!reviews) return <p className="m-0 text-stone-500">Loading…</p>;
  if (reviews.length === 0) {
    return <p className="m-0 text-stone-500">No reviews of your books yet.</p>;
  }
  return (
    <ul id="wd-author-reviews" className="m-0 list-none p-0">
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

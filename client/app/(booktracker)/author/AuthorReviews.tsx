"use client";

import { useEffect, useState } from "react";
import * as client from "../books/client";
import type { CachedBook } from "../books/client";
import type { Review } from "../store/reviewsStore";
import ReviewCard from "../ReviewCard";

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
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </ul>
  );
}

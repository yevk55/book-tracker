"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as client from "./books/client";
import type { CachedBook } from "./books/client";
import ShelfBookCard from "./books/ShelfBookCard";

export default function CurrentlyReading() {
  const [books, setBooks] = useState<CachedBook[] | null>(null);

  useEffect(() => {
    const fetchReading = async () => {
      const reading = await client.findBooksForUserByStatus("current", "READING");
      // A shelf whose book was never saved comes back as null, so skip those.
      setBooks(reading.filter((b: CachedBook | null) => b));
    };
    void fetchReading();
  }, []);

  if (!books) return <p className="m-0 text-stone-500">Loading…</p>;
  if (books.length === 0) {
    return (
      <p className="m-0 text-stone-500">
        Nothing on your Reading shelf yet.{" "}
        <Link href="/search" className="text-emerald-800 hover:underline">
          Find a book
        </Link>
      </p>
    );
  }
  return (
    <div
      id="wd-currently-reading"
      className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4"
    >
      {books.map((book) => (
        <ShelfBookCard key={book._id} book={book} />
      ))}
    </div>
  );
}

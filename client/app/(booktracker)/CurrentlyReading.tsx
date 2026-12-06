"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import * as client from "./books/client";
import type { CachedBook } from "./books/client";

export default function CurrentlyReading() {
  const [books, setBooks] = useState<CachedBook[] | null>(null);

  useEffect(() => {
    const fetchReading = async () => {
      const reading = await client.findBooksForUserByStatus("current", "READING");
      setBooks(reading.filter((b: CachedBook | null) => b));
    };
    void fetchReading();
  }, []);

  return (
    <>
      <h2 className="mt-8 mb-2 text-xl font-semibold">
        Currently reading ({books?.length ?? 0})
      </h2>
      <hr className="mb-4" />
      {!books ? (
        <p className="m-0 text-stone-500">Loading…</p>
      ) : books.length === 0 ? (
        <p className="m-0 text-stone-500">Nothing on your Reading shelf yet.</p>
      ) : (
        <div
          id="wd-currently-reading"
          className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4"
        >
          {books.map((book) => (
            <div
              key={book._id}
              className="wd-shelf-book overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm"
            >
              <Link href={`/details/${book._id}`} className="block text-stone-900 no-underline">
                {book.thumbnail ? (
                  <Image
                    src={book.thumbnail}
                    width={128}
                    height={192}
                    alt={`Cover of ${book.title}`}
                    className="block aspect-[2/3] h-auto w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[2/3] w-full items-center justify-center bg-stone-200 text-sm text-stone-500">
                    No cover
                  </div>
                )}
                <div className="p-2">
                  <h5 className="m-0 truncate text-sm font-semibold">{book.title}</h5>
                  <p className="m-0 mt-0.5 truncate text-xs text-stone-600">
                    {book.authors?.join(", ") ?? "Unknown author"}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

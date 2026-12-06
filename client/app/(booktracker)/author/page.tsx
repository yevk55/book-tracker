"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../books/client";
import type { CachedBook } from "../books/client";
import AuthorReviews from "./AuthorReviews";

export default function Author() {
  const { currentUser } = useAccountContext();
  const isAuthor = currentUser?.role === "AUTHOR";
  const router = useRouter();
  const [books, setBooks] = useState<CachedBook[] | null>(null);

  // Only authors have this page: send everyone else away.
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (!isAuthor) {
      router.push("/");
    }
  }, [currentUser, isAuthor, router]);

  useEffect(() => {
    if (!isAuthor) return;
    const load = async () => {
      setBooks(await client.findBooksClaimedBy("current"));
    };
    load();
  }, [isAuthor]);

  if (!currentUser || !isAuthor) return null;
  return (
    <div id="wd-author-dashboard" className="mx-auto max-w-4xl">
      <h1 id="wd-author-title" className="m-0 text-3xl font-semibold">
        Author dashboard
      </h1>
      <hr className="my-4" />

      <h2 id="wd-author-books-title" className="m-0 mb-2 text-xl font-semibold">
        Your books ({books?.length ?? 0})
      </h2>
      {!books ? (
        <p className="m-0 text-stone-500">Loading…</p>
      ) : books.length === 0 ? (
        <p className="m-0 text-stone-500">
          You haven&apos;t claimed any books yet.
        </p>
      ) : (
        <>
          <div
            id="wd-author-books"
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
          <h2 className="mt-8 mb-2 text-xl font-semibold">Reviews of your books</h2>
          <AuthorReviews books={books} />
        </>
      )}
    </div>
  );
}

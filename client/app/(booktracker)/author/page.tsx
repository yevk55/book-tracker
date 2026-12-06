"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../books/client";
import type { CachedBook } from "../books/client";
import ShelfBookCard from "../books/ShelfBookCard";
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
          You haven&apos;t claimed any books yet.{" "}
          <Link href="/search" className="text-emerald-800 hover:underline">
            Search for one of yours
          </Link>{" "}
          and press Claim this book.
        </p>
      ) : (
        <>
          <div
            id="wd-author-books"
            className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4"
          >
            {books.map((book) => (
              <ShelfBookCard key={book._id} book={book} />
            ))}
          </div>
          <h2 className="mt-8 mb-2 text-xl font-semibold">Reviews of your books</h2>
          <AuthorReviews books={books} />
        </>
      )}
    </div>
  );
}

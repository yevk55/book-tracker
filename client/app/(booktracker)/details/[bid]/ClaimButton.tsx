"use client";

import { useEffect, useState } from "react";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../../books/client";
import type { CachedBook } from "../../books/client";

// Returns the id of the author who claimed this book, or null.
const findClaimedBy = async (bookId: string) => {
  const saved: CachedBook | null = await client.findBookById(bookId);
  return saved?.claimedBy ?? null;
};

export default function ClaimButton({ book }: { book: CachedBook }) {
  const { currentUser } = useAccountContext();
  const isAuthor = currentUser?.role === "AUTHOR";
  // undefined while loading, null when nobody has claimed it.
  const [claimedBy, setClaimedBy] = useState<string | null | undefined>(undefined);

  const reload = async () => {
    setClaimedBy(await findClaimedBy(book._id));
  };
  useEffect(() => {
    if (!isAuthor) return;
    const load = async () => {
      setClaimedBy(await findClaimedBy(book._id));
    };
    load();
  }, [isAuthor, book._id]);

  const onClaim = async () => {
    if (!currentUser || claimedBy) return;
    await client.saveBook(book);
    try {
      await client.claimBook(book._id);
    } catch {
      // Another author claimed it first; reload shows that.
    }
    await reload();
  };

  if (!currentUser || !isAuthor || claimedBy === undefined) return null;

  if (claimedBy === currentUser._id) {
    return (
      <p id="wd-claimed-by-you" className="m-0 mt-3 font-medium text-emerald-900">
        You wrote this ✓
      </p>
    );
  }
  if (claimedBy) {
    return (
      <p id="wd-claimed-by-other" className="m-0 mt-3 text-stone-500">
        Claimed by another author
      </p>
    );
  }
  return (
    <button
      type="button"
      onClick={onClaim}
      id="wd-claim-btn"
      className="mt-3 cursor-pointer rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
    >
      Claim this book
    </button>
  );
}

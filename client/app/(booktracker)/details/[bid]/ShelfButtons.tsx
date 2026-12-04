"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../../books/client";
import type { CachedBook, ShelfStatus } from "../../books/client";

const SHELVES: { status: ShelfStatus; label: string }[] = [
  { status: "WANT_TO_READ", label: "Want to Read" },
  { status: "READING", label: "Reading" },
  { status: "READ", label: "Read" },
];

// Checks each shelf and returns the one this book is on, or null.
const findShelfStatus = async (bookId: string) => {
  for (const shelf of SHELVES) {
    const books = await client.findBooksForUserByStatus("current", shelf.status);
    if (books.some((b: CachedBook) => b._id === bookId)) {
      return shelf.status;
    }
  }
  return null;
};

export default function ShelfButtons({ book }: { book: CachedBook }) {
  const { currentUser } = useAccountContext();
  const [status, setStatus] = useState<ShelfStatus | null>(null);

  const reload = async () => {
    if (!currentUser) return;
    setStatus(await findShelfStatus(book._id));
  };
  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      setStatus(await findShelfStatus(book._id));
    };
    load();
  }, [currentUser, book._id]);

  const onShelve = async (newStatus: ShelfStatus) => {
    if (!currentUser) return;
    await client.saveBook(book);
    if (status) {
      await client.updateShelfStatus(book._id, newStatus);
    } else {
      await client.shelveBook(book._id, newStatus);
    }
    await reload();
  };

  const onRemove = async () => {
    if (!currentUser || !status) return;
    await client.unshelveBook(book._id);
    await reload();
  };

  if (!currentUser) {
    return (
      <Link href="/login" id="wd-shelf-login-link" className="mt-4 inline-block text-emerald-800 hover:underline">
        Log in to add this book to your shelves
      </Link>
    );
  }

  return (
    <div id="wd-shelf-buttons" className="mt-4 flex flex-wrap gap-2">
      {SHELVES.map((shelf) => (
        <button
          key={shelf.status}
          type="button"
          onClick={() => onShelve(shelf.status)}
          id={`wd-shelf-${shelf.status.toLowerCase()}-btn`}
          className={`cursor-pointer rounded border px-3 py-1.5 ${
            status === shelf.status
              ? "border-emerald-900 bg-emerald-900 text-amber-50"
              : "border-stone-300 bg-white text-stone-800 hover:bg-stone-100"
          }`}
        >
          {shelf.label}
        </button>
      ))}
      {status && (
        <button
          type="button"
          onClick={onRemove}
          id="wd-shelf-remove-btn"
          className="cursor-pointer rounded border border-red-300 bg-white px-3 py-1.5 text-red-700 hover:bg-red-50"
        >
          Remove
        </button>
      )}
    </div>
  );
}

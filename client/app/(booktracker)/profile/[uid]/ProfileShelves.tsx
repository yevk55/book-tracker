"use client";

import { useEffect, useState } from "react";
import * as client from "../../books/client";
import type { CachedBook, ShelfStatus } from "../../books/client";
import ShelfBookCard from "../../books/ShelfBookCard";

const SHELVES: { status: ShelfStatus; label: string }[] = [
  { status: "WANT_TO_READ", label: "Want to Read" },
  { status: "READING", label: "Reading" },
  { status: "READ", label: "Read" },
];

type Shelves = Record<ShelfStatus, CachedBook[]>;

// Loads all three shelves for this user.
const findShelves = async (userId: string) => {
  const shelves: Shelves = { WANT_TO_READ: [], READING: [], READ: [] };
  for (const shelf of SHELVES) {
    const books = await client.findBooksForUserByStatus(userId, shelf.status);
    // A shelf whose book was never saved comes back as null, so skip those.
    shelves[shelf.status] = books.filter((b: CachedBook | null) => b);
  }
  return shelves;
};

export default function ProfileShelves({ userId }: { userId: string }) {
  const [shelves, setShelves] = useState<Shelves | null>(null);

  useEffect(() => {
    const fetchShelves = async () => {
      setShelves(await findShelves(userId));
    };
    void fetchShelves();
  }, [userId]);

  if (!shelves) return <p className="m-0 text-stone-500">Loading…</p>;
  return (
    <div id="wd-profile-shelves">
      {SHELVES.map((shelf) => (
        <div key={shelf.status} className="mb-4">
          <h3 className="m-0 mb-2 text-base font-semibold">
            {shelf.label} ({shelves[shelf.status].length})
          </h3>
          {shelves[shelf.status].length === 0 ? (
            <p className="m-0 text-sm text-stone-500">Nothing here yet</p>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
              {shelves[shelf.status].map((book) => (
                <ShelfBookCard key={book._id} book={book} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

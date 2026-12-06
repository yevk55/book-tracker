import Link from "next/link";
import Image from "next/image";
import type { CachedBook } from "./client";

export default function ShelfBookCard({ book }: { book: CachedBook }) {
  return (
    <div className="wd-shelf-book overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
      <Link
        href={`/details/${book._id}`}
        className="wd-shelf-book-link block text-stone-900 no-underline"
      >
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
          <h5 className="wd-shelf-book-title m-0 truncate text-sm leading-snug font-semibold">
            {book.title}
          </h5>
          <p className="wd-shelf-book-authors m-0 mt-0.5 truncate text-xs leading-snug text-stone-600">
            {book.authors?.join(", ") ?? "Unknown author"}
          </p>
        </div>
      </Link>
    </div>
  );
}

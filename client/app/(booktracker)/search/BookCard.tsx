import Link from "next/link";
import Image from "next/image";
import * as client from "./client";

export default function BookCard({ book }: { book: client.GoogleBook }) {
  const cover = book.volumeInfo.imageLinks?.thumbnail?.replace(
    "http://",
    "https://",
  );

  return (
    <div className="wd-book-card overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
      <Link href={`/details/${book.id}`} className="wd-book-card-link block">
        <div>
          {cover ? (
            <Image
              src={cover}
              width={128}
              height={192}
              alt={`Cover of ${book.volumeInfo.title}`}
              className="block aspect-[2/3] h-auto w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full items-center justify-center bg-stone-200 text-sm text-stone-500">
              No cover
            </div>
          )}
        </div>
        <div className="p-2">
          <h5 className="wd-book-card-title m-0 truncate text-sm leading-snug font-semibold">
            {book.volumeInfo.title}
          </h5>
          <p className="wd-book-card-authors m-0 mt-0.5 truncate text-xs leading-snug text-stone-600">
            {book.volumeInfo.authors?.join(", ") ?? "Unknown author"}
          </p>
        </div>
      </Link>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import * as client from "../../search/client";
import Breadcrumb from "./Breadcrumb";
import ShelfButtons from "./ShelfButtons";
import ClaimButton from "./ClaimButton";
import Reviews from "./Reviews";

export default function Details() {
  const { bid } = useParams();
  const bookId = String(bid);
  const [book, setBook] = useState<client.GoogleBook | null>(null);

  useEffect(() => {
    const load = async () => {
      setBook(await client.findBookById(bookId));
    };
    load();
  }, [bookId]);

  if (!book) {
    return <p id="wd-details-loading">Loading…</p>;
  }

  const info = book.volumeInfo;
  const cover = (
    info.imageLinks?.medium ??
    info.imageLinks?.small ??
    info.imageLinks?.thumbnail
  )?.replace("http://", "https://");

  // Google's descriptions contain HTML tags (<p>, <br>, <b>). Turn line
  // breaks into new lines and remove the other tags, so only text shows.
  const description = info.description
    ?.replace(/<br\s*\/?>|<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();

  // The same book info is saved in our database before shelving or reviewing.
  const cachedBook = {
    _id: bookId,
    title: info.title,
    authors: info.authors,
    thumbnail: cover,
  };

  return (
    <div id="wd-details-screen" className="mx-auto max-w-4xl">
      <Breadcrumb title={info.title} />
      <div className="flex flex-col gap-6 sm:flex-row">
        {cover ? (
          <Image
            src={cover}
            width={240}
            height={360}
            alt={`Cover of ${info.title}`}
            className="block h-auto w-48 shrink-0 self-start rounded shadow"
          />
        ) : (
          <div className="flex aspect-[2/3] w-48 shrink-0 items-center justify-center rounded bg-stone-200 text-stone-500">
            No cover
          </div>
        )}

        <div>
          <h1 className="m-0 text-3xl font-semibold">{info.title}</h1>
          <p className="m-0 mt-1 text-lg text-stone-600">
            {info.authors?.join(", ") ?? "Unknown author"}
          </p>

          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="font-medium">Publisher</dt>
            <dd className="m-0">{info.publisher ?? "Unknown"}</dd>
            <dt className="font-medium">Published</dt>
            <dd className="m-0">{info.publishedDate ?? "Unknown"}</dd>
            <dt className="font-medium">Pages</dt>
            <dd className="m-0">{info.pageCount ?? "Unknown"}</dd>
            <dt className="font-medium">Categories</dt>
            <dd className="m-0">{info.categories?.join(", ") ?? "None listed"}</dd>
          </dl>

          <ShelfButtons book={cachedBook} />
          <ClaimButton book={cachedBook} />
        </div>
      </div>

      <h2 className="mt-8 mb-2 text-xl font-semibold">Description</h2>
      <p id="wd-details-description" className="m-0 whitespace-pre-line">
        {description || "No description available."}
      </p>

      <Reviews book={cachedBook} />
    </div>
  );
}

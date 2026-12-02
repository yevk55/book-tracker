"use client";

import { useState } from "react";
import * as client from "./client";
import BookCard from "./BookCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<client.GoogleBook[]>([]);

  const search = async () => {
    const results = await client.searchBooks(query);
    setBooks(results);
  };

  return (
    <div id="wd-search-screen">
      <h1 className="mb-4 text-2xl font-semibold">Search</h1>

      <label htmlFor="wd-search-input" className="mb-1 block font-medium">
        Search books
      </label>
      <div className="flex gap-2">
        <input
          id="wd-search-input"
          placeholder="Book name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-md rounded border border-stone-300 px-3 py-1.5"
        />
        <button
          type="button"
          onClick={search}
          id="wd-search-btn"
          className="rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
        >
          Search
        </button>
      </div>

      <div
        id="wd-search-results"
        className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8"
      >
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

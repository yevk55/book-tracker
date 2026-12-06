import { Suspense } from "react";
import SearchBooks from "./SearchBooks";

// useSearchParams needs a Suspense boundary, like the Lab 4 query-params page.
export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <SearchBooks />
    </Suspense>
  );
}

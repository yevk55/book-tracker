import { Suspense } from "react";
import SearchBooks from "./SearchBooks";

export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <SearchBooks />
    </Suspense>
  );
}

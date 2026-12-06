import Link from "next/link";

export default function Welcome() {
  return (
    <div id="wd-welcome" className="mb-8 rounded-lg bg-emerald-900 p-6 text-amber-50">
      <h1 className="m-0 text-3xl font-semibold">Welcome to Book Tracker</h1>
      <p className="m-0 mt-2 text-amber-100">
        Find books, keep track of what you want to read, are reading and have read, and see what
        other readers think.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/search"
          id="wd-welcome-search"
          className="rounded bg-amber-50 px-3 py-1.5 font-medium hover:bg-amber-100"
        >
          {/* booktracker.css makes links inherit the cream text color, so set it on a span. */}
          <span className="text-emerald-900">Search books</span>
        </Link>
        <Link
          href="/login"
          id="wd-welcome-login"
          className="rounded border border-amber-50 px-3 py-1.5 hover:bg-emerald-800"
        >
          Log in
        </Link>
        <Link
          href="/register"
          id="wd-welcome-register"
          className="rounded border border-amber-50 px-3 py-1.5 hover:bg-emerald-800"
        >
          Register
        </Link>
      </div>
    </div>
  );
}

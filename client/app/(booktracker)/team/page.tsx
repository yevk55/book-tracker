import Link from "next/link";

export default function Team() {
  return (
    <div
      id="wd-team"
      className="mx-auto grid max-w-4xl grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 text-lg"
    >
      <span className="text-[1.2rem] font-semibold">Team</span>
      <span>Yevgeniy Karangel, CS5610 Section 09</span>

      <span className="font-semibold">Repositories</span>
      <span>
        <Link href="https://github.com/yevk55/book-tracker/tree/main/client" id="wd-client-repo-link">
          <span className="text-blue-700 underline">Client</span>
        </Link>
        ,{" "}
        <Link href="https://github.com/yevk55/book-tracker/tree/main/server" id="wd-server-repo-link">
          <span className="text-blue-700 underline">Server</span>
        </Link>
      </span>
    </div>
  );
}

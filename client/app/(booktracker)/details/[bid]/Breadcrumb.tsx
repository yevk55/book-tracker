import Link from "next/link";

export default function Breadcrumb({ title }: { title: string }) {
  return (
    <nav id="wd-breadcrumb" className="mb-4 text-sm text-stone-500">
      <Link href="/search" className="hover:text-emerald-800 hover:underline">
        Search
      </Link>
      <span className="mx-2">&gt;</span>
      <span className="text-stone-700">{title}</span>
    </nav>
  );
}

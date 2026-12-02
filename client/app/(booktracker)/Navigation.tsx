"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiOutlineHome, AiOutlineSearch } from "react-icons/ai";
import { FaBookOpen, FaRegCircleUser } from "react-icons/fa6";

const LINKS = [
  { label: "Home", path: "/", icon: AiOutlineHome },
  { label: "Search", path: "/search", icon: AiOutlineSearch },
] as const;

export default function BookTrackerNavigation() {
  const pathname = usePathname() ?? "";
  const accountActive =
    pathname.includes("/login") ||
    pathname.includes("/register") ||
    pathname.includes("/profile");

  return (
    <nav
      id="wd-booktracker-navigation"
      className="flex items-center justify-between bg-emerald-900 px-4 py-3 text-amber-50"
    >
      <Link
        href="/"
        id="wd-logo-link"
        className="flex items-center gap-2 font-semibold"
      >
        <FaBookOpen className="text-xl" />
        Book Tracker
      </Link>

      <div className="flex gap-4">
        {LINKS.map((link) => {
          const active =
            link.path === "/"
              ? pathname === "/"
              : pathname.includes(link.path);
          const Icon = link.icon;
          return (
            <Link
              key={link.label}
              href={link.path}
              id={`wd-${link.label.toLowerCase()}-link`}
              className={`flex items-center gap-1 ${
                active ? "font-semibold text-amber-300" : "hover:text-amber-200"
              }`}
            >
              <Icon className="text-xl" />
              <span className="hidden sm:inline">{link.label}</span>
            </Link>
          );
        })}
      </div>

      <Link
        href="/login"
        id="wd-account-link"
        className={`flex items-center gap-1 ${
          accountActive ? "font-semibold text-amber-300" : "hover:text-amber-200"
        }`}
      >
        <FaRegCircleUser className="text-xl" />
        <span className="hidden sm:inline">Account</span>
      </Link>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AiOutlineHome, AiOutlineSearch } from "react-icons/ai";
import {
  FaArrowRightFromBracket,
  FaBookOpen,
  FaPenNib,
  FaRegCircleUser,
  FaUserShield,
} from "react-icons/fa6";
import { useAccountContext } from "./account/AccountContext";
import * as client from "./account/client";

const LINKS = [
  { label: "Home", path: "/", icon: AiOutlineHome },
  { label: "Search", path: "/search", icon: AiOutlineSearch },
];

export default function BookTrackerNavigation() {
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const accountActive =
    pathname.includes("/login") ||
    pathname.includes("/register") ||
    pathname.includes("/profile");

  const links = [...LINKS];
  if (currentUser?.role === "AUTHOR") {
    links.push({ label: "Author", path: "/author", icon: FaPenNib });
  }
  if (currentUser?.role === "ADMIN") {
    links.push({ label: "Admin", path: "/admin", icon: FaUserShield });
  }

  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
    router.push("/login");
  };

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
        {links.map((link) => {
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

      <div className="flex items-center gap-4">
        <Link
          href={currentUser ? "/profile" : "/login"}
          id="wd-account-link"
          className={`flex items-center gap-1 ${
            accountActive ? "font-semibold text-amber-300" : "hover:text-amber-200"
          }`}
        >
          <FaRegCircleUser className="text-xl" />
          <span className="hidden sm:inline">
            {currentUser ? currentUser.username : "Account"}
          </span>
        </Link>
        {currentUser && (
          <button
            type="button"
            onClick={signout}
            id="wd-signout-btn"
            className="flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-base text-amber-50 hover:text-amber-200"
          >
            <FaArrowRightFromBracket className="text-lg" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        )}
      </div>
    </nav>
  );
}

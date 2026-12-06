"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../account/client";

export default function Signup() {
  const [user, setUser] = useState({
    username: "",
    password: "",
    role: "READER",
  });
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signup = async () => {
    const current = await client.signup(user);
    setCurrentUser(current);
    router.push("/");
  };

  return (
    <div id="wd-signup-screen" className="mx-auto flex max-w-sm flex-col gap-3">
      <h3 className="m-0 text-2xl font-semibold">Sign up</h3>
      <input
        placeholder="username"
        id="wd-username"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <input
        placeholder="password"
        type="password"
        id="wd-password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <input
        placeholder="verify password"
        type="password"
        id="wd-password-verify"
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <select
        id="wd-role"
        value={user.role}
        onChange={(e) => setUser({ ...user, role: e.target.value })}
        className="rounded border border-stone-300 bg-white px-3 py-1.5"
      >
        <option value="READER">Reader</option>
        <option value="AUTHOR">Author</option>
      </select>
      <button
        type="button"
        onClick={signup}
        id="wd-signup-btn"
        className="rounded border-0 bg-[#33502c] px-3 py-1.5 text-amber-50 hover:bg-[#416336]"
      >
        Sign up
      </button>
      <Link href="/login" id="wd-signin-link" className="text-[#416336] hover:underline">
        Sign in
      </Link>
    </div>
  );
}

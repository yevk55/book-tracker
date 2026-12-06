"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../account/client";

export default function Signin() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signin = async () => {
    const user = await client.signin(credentials);
    if (!user) return;
    setCurrentUser(user);
    router.push("/");
  };

  return (
    <div id="wd-signin-screen" className="mx-auto flex max-w-sm flex-col gap-3">
      <h3 className="m-0 text-2xl font-semibold">Sign in</h3>
      <input
        placeholder="username"
        id="wd-username"
        value={credentials.username}
        onChange={(e) =>
          setCredentials({ ...credentials, username: e.target.value })
        }
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <input
        placeholder="password"
        type="password"
        id="wd-password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({ ...credentials, password: e.target.value })
        }
        className="rounded border border-stone-300 px-3 py-1.5"
      />
      <button
        type="button"
        onClick={signin}
        id="wd-signin-btn"
        className="rounded border-0 bg-[#33502c] px-3 py-1.5 text-amber-50 hover:bg-[#416336]"
      >
        Sign in
      </button>
      <Link href="/register" id="wd-signup-link" className="text-[#416336] hover:underline">
        Sign up
      </Link>
    </div>
  );
}

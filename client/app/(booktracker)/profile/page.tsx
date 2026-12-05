"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext, type User } from "../account/AccountContext";
import * as client from "../account/client";

const inputClass = "rounded border border-stone-300 px-3 py-1.5";
const labelClass = "text-sm font-medium text-stone-600";

export default function Profile() {
  const { currentUser, setCurrentUser } = useAccountContext();
  // Session has already loaded currentUser before this page shows,
  // so the form can start with it.
  const [profile, setProfile] = useState<User | null>(currentUser);
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    }
  }, [currentUser, router]);

  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
    router.push("/login");
  };

  const updateProfile = async () => {
    if (!profile) return;
    const user = await client.updateUser(profile);
    setCurrentUser(user);
  };

  if (!profile) return null;
  return (
    <div id="wd-profile-screen" className="mx-auto flex max-w-md flex-col gap-2">
      <h3 className="m-0 mb-2 text-2xl font-semibold">Profile</h3>
      <p id="wd-role" className="m-0 mb-2 text-stone-600">
        Role: <span className="font-medium">{profile.role}</span>
      </p>

      <label htmlFor="wd-username" className={labelClass}>Username</label>
      <input
        id="wd-username"
        value={profile.username}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        className={inputClass}
      />
      <label htmlFor="wd-firstname" className={labelClass}>First name</label>
      <input
        id="wd-firstname"
        value={profile.firstName ?? ""}
        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
        className={inputClass}
      />
      <label htmlFor="wd-lastname" className={labelClass}>Last name</label>
      <input
        id="wd-lastname"
        value={profile.lastName ?? ""}
        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
        className={inputClass}
      />
      <label htmlFor="wd-email" className={labelClass}>Email</label>
      <input
        id="wd-email"
        type="email"
        value={profile.email ?? ""}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        className={inputClass}
      />
      <label htmlFor="wd-phone" className={labelClass}>Phone</label>
      <input
        id="wd-phone"
        type="tel"
        value={profile.phone ?? ""}
        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
        className={inputClass}
      />
      <label htmlFor="wd-bio" className={labelClass}>Bio</label>
      <textarea
        id="wd-bio"
        rows={3}
        value={profile.bio ?? ""}
        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
        className={inputClass}
      />

      {profile.role === "READER" && (
        <>
          <label htmlFor="wd-favorite-genre" className={labelClass}>Favorite genre</label>
          <input
            id="wd-favorite-genre"
            value={profile.favoriteGenre ?? ""}
            onChange={(e) => setProfile({ ...profile, favoriteGenre: e.target.value })}
            className={inputClass}
          />
          <label htmlFor="wd-reading-goal" className={labelClass}>Reading goal (books per year)</label>
          <input
            id="wd-reading-goal"
            type="number"
            min={0}
            value={profile.readingGoal ?? ""}
            onChange={(e) => setProfile({ ...profile, readingGoal: Number(e.target.value) })}
            className={inputClass}
          />
        </>
      )}

      {profile.role === "AUTHOR" && (
        <>
          <label htmlFor="wd-pen-name" className={labelClass}>Pen name</label>
          <input
            id="wd-pen-name"
            value={profile.penName ?? ""}
            onChange={(e) => setProfile({ ...profile, penName: e.target.value })}
            className={inputClass}
          />
          <label htmlFor="wd-website" className={labelClass}>Website</label>
          <input
            id="wd-website"
            type="url"
            value={profile.website ?? ""}
            onChange={(e) => setProfile({ ...profile, website: e.target.value })}
            className={inputClass}
          />
        </>
      )}

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={updateProfile}
          id="wd-update-btn"
          className="cursor-pointer rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
        >
          Update
        </button>
        <button
          type="button"
          onClick={signout}
          id="wd-profile-signout-btn"
          className="cursor-pointer rounded border border-red-300 bg-white px-3 py-1.5 text-red-700 hover:bg-red-50"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

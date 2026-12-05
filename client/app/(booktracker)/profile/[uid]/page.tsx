"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";
import { useAccountContext, type User } from "../../account/AccountContext";
import * as client from "../../account/client";
import FollowButton from "./FollowButton";
import UserList from "./UserList";
import ProfileShelves from "./ProfileShelves";
import ProfileReviews from "./ProfileReviews";

export default function PublicProfile() {
  const { uid } = useParams();
  const userId = String(uid);
  const { currentUser } = useAccountContext();
  const router = useRouter();
  // undefined = still loading, null = no user with this id.
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [following, setFollowing] = useState<User[]>([]);
  const [followers, setFollowers] = useState<User[]>([]);

  // Your own profile is edited on /profile.
  useEffect(() => {
    if (currentUser && currentUser._id === userId) {
      router.push("/profile");
    }
  }, [currentUser, userId, router]);

  useEffect(() => {
    const fetchUser = async () => {
      const next = await client.findUserById(userId);
      setUser(next ?? null);
    };
    void fetchUser();
  }, [userId]);

  useEffect(() => {
    const fetchFollows = async () => {
      setFollowing(await client.findFollowing(userId));
      setFollowers(await client.findFollowers(userId));
    };
    void fetchFollows();
  }, [userId]);

  // Called by FollowButton after Follow/Unfollow, like Ch6 Dashboard's onChange.
  const fetchFollowers = async () => {
    setFollowers(await client.findFollowers(userId));
  };

  if (user === undefined) {
    return <p id="wd-public-profile-loading">Loading…</p>;
  }
  if (user === null) {
    return <p id="wd-public-profile-not-found">User not found.</p>;
  }

  return (
    <div id="wd-public-profile-screen" className="mx-auto max-w-3xl">
      <div className="wd-people-details mx-auto max-w-md">
        <div className="mt-2 text-center">
          <FaUserCircle className="text-6xl text-stone-400" />
        </div>
        <hr className="my-3 border-stone-300" />
        <div className="wd-name text-2xl font-semibold">
          {user.firstName} {user.lastName}
        </div>
        <FollowButton userId={userId} onChange={fetchFollowers} />
        <br />
        <b>Username:</b> <span className="wd-username">{user.username}</span>
        <br />
        <b>Role:</b> <span className="wd-roles">{user.role}</span>
        <br />
        <b>Bio:</b> <span className="wd-bio">{user.bio || "No bio yet."}</span>
        <br />
        {user.role === "READER" && (
          <>
            <b>Favorite genre:</b>{" "}
            <span className="wd-favorite-genre">{user.favoriteGenre || "Not set"}</span>
            <br />
            <b>Reading goal:</b>{" "}
            <span className="wd-reading-goal">
              {user.readingGoal ? `${user.readingGoal} books per year` : "Not set"}
            </span>
            <br />
          </>
        )}
        {user.role === "AUTHOR" && (
          <>
            <b>Pen name:</b> <span className="wd-pen-name">{user.penName || "Not set"}</span>
            <br />
            <b>Website:</b>{" "}
            <span className="wd-website">
              {user.website ? (
                <a
                  href={user.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-800 underline"
                >
                  {user.website}
                </a>
              ) : (
                "Not set"
              )}
            </span>
            <br />
          </>
        )}
        <hr className="my-3 border-stone-300" />
      </div>

      <h2 className="mt-8 mb-2 text-xl font-semibold">Shelves</h2>
      <ProfileShelves userId={userId} />

      <h2 className="mt-8 mb-2 text-xl font-semibold">Reviews</h2>
      <ProfileReviews userId={userId} />

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div id="wd-profile-following">
          <h2 className="m-0 mb-2 text-xl font-semibold">Following ({following.length})</h2>
          <UserList users={following} emptyText="Not following anyone yet" />
        </div>
        <div id="wd-profile-followers">
          <h2 className="m-0 mb-2 text-xl font-semibold">Followers ({followers.length})</h2>
          <UserList users={followers} emptyText="No followers yet" />
        </div>
      </div>
    </div>
  );
}

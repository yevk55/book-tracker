"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAccountContext, type User } from "../../account/AccountContext";
import * as client from "../../account/client";

// Checks whether the logged-in user follows this user.
const findIsFollowing = async (userId: string) => {
  const following = await client.findFollowing("current");
  return following.some((u: User) => u._id === userId);
};

export default function FollowButton({
  userId,
  onChange,
}: {
  userId: string;
  onChange: () => Promise<void>;
}) {
  const { currentUser } = useAccountContext();
  const [following, setFollowing] = useState(false);

  const reload = async () => {
    if (!currentUser) return;
    setFollowing(await findIsFollowing(userId));
  };
  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      setFollowing(await findIsFollowing(userId));
    };
    load();
  }, [currentUser, userId]);

  const onFollow = async () => {
    if (!currentUser || following) return;
    await client.followUser(userId);
    await reload();
    await onChange();
  };

  const onUnfollow = async () => {
    if (!currentUser || !following) return;
    await client.unfollowUser(userId);
    await reload();
    await onChange();
  };

  if (!currentUser) {
    return (
      <Link href="/login" id="wd-follow-login-link" className="mt-2 inline-block text-emerald-800 hover:underline">
        Log in to follow
      </Link>
    );
  }

  return following ? (
    <div className="mt-2 flex items-center gap-2">
      <span id="wd-following-label" className="font-medium text-emerald-900">
        Following ✓
      </span>
      <button
        type="button"
        onClick={onUnfollow}
        id="wd-unfollow-btn"
        className="cursor-pointer rounded border border-red-300 bg-white px-3 py-1.5 text-red-700 hover:bg-red-50"
      >
        Unfollow
      </button>
    </div>
  ) : (
    <button
      type="button"
      onClick={onFollow}
      id="wd-follow-btn"
      className="mt-2 cursor-pointer rounded bg-emerald-900 px-3 py-1.5 text-amber-50 hover:bg-emerald-800"
    >
      Follow
    </button>
  );
}

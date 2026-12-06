"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext, type User } from "../account/AccountContext";
import * as client from "../account/client";
import PeopleTable from "./PeopleTable";
import PeopleDetails from "./PeopleDetails";
import AdminReviews from "./AdminReviews";

export default function Admin() {
  const { currentUser } = useAccountContext();
  const isAdmin = currentUser?.role === "ADMIN";
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [uid, setUid] = useState<string | null>(null);

  // Only admins have this page: send everyone else away.
  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    } else if (!isAdmin) {
      router.push("/");
    }
  }, [currentUser, isAdmin, router]);

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };
  useEffect(() => {
    if (!isAdmin) return;
    const load = async () => {
      setUsers(await client.findAllUsers());
    };
    load();
  }, [isAdmin]);

  const filterUsersByRole = async (next: string) => {
    setRole(next);
    setName("");
    if (next) {
      setUsers(await client.findUsersByRole(next));
    } else {
      await fetchUsers();
    }
  };
  const filterUsersByName = async (next: string) => {
    setName(next);
    setRole("");
    if (next) {
      setUsers(await client.findUsersByPartialName(next));
    } else {
      await fetchUsers();
    }
  };
  // After an edit or delete, close the panel and reload the table.
  const closeDetails = async () => {
    setUid(null);
    setRole("");
    setName("");
    await fetchUsers();
  };

  if (!currentUser || !isAdmin) return null;
  return (
    <div id="wd-admin" className="mx-auto max-w-4xl">
      <h1 className="m-0 text-3xl font-semibold">Admin</h1>
      <hr className="my-4" />

      <h2 className="m-0 mb-2 text-xl font-semibold">Users ({users.length})</h2>
      <div className="mb-2 flex flex-wrap gap-2">
        <input
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
          placeholder="Search by first or last name"
          className="wd-filter-by-name w-full max-w-xs rounded border border-stone-300 px-2 py-1"
        />
        <select
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
          className="wd-select-role rounded border border-stone-300 bg-white px-2 py-1"
        >
          <option value="">All roles</option>
          <option value="READER">Readers</option>
          <option value="AUTHOR">Authors</option>
          <option value="ADMIN">Admins</option>
        </select>
      </div>
      <PeopleTable users={users} onSelect={setUid} />
      <PeopleDetails uid={uid} onClose={closeDetails} />

      <h2 className="mt-8 mb-2 text-xl font-semibold">Recent reviews</h2>
      <AdminReviews />
    </div>
  );
}

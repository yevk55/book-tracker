"use client";

import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { FaCheck, FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import { useAccountContext, type User } from "../account/AccountContext";
import * as client from "../account/client";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const { currentUser } = useAccountContext();
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState<User["role"]>("READER");
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!uid) return;
    const fetchUser = async () => {
      const next: User = await client.findUserById(uid);
      setUser(next);
      setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
      setRole(next?.role ?? "READER");
      setEditing(false);
      setConfirmDelete(false);
    };
    fetchUser();
  }, [uid]);

  if (!uid || !user) return null;

  const saveUser = async () => {
    const [firstName, ...rest] = name.split(" ");
    const lastName = rest.join(" ");
    const updates = { _id: uid, firstName, lastName, role };
    await client.updateUser(updates);
    setEditing(false);
    onClose();
  };
  const removeUser = async () => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed end-0 top-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow-lg">
      <button
        onClick={onClose}
        type="button"
        className="wd-close-details absolute end-2 top-2 cursor-pointer border-0 bg-transparent p-0"
        title="Close"
      >
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="inline text-6xl text-stone-400" />
      </div>
      <hr className="my-3" />
      <div className="text-lg font-semibold text-emerald-900">
        {!editing && (
          <FaPencil
            onClick={() => setEditing(true)}
            className="wd-edit float-end mt-1 cursor-pointer text-base"
            title="Edit"
          />
        )}
        {editing && (
          <FaCheck
            onClick={saveUser}
            className="wd-save float-end mt-1 cursor-pointer text-base"
            title="Save"
          />
        )}
        {editing ? (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
            className="wd-edit-name w-3/4 rounded border border-stone-300 px-2 py-1 text-base font-normal"
          />
        ) : (
          <div onClick={() => setEditing(true)} className="wd-name">
            {user.firstName} {user.lastName}
          </div>
        )}
      </div>
      <div className="mt-3 text-sm leading-7">
        <b>Role:</b>{" "}
        {editing ? (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as User["role"])}
            className="wd-edit-role rounded border border-stone-300 bg-white px-2 py-1"
          >
            <option value="READER">Reader</option>
            <option value="AUTHOR">Author</option>
            <option value="ADMIN">Admin</option>
          </select>
        ) : (
          <span className="wd-roles">{user.role}</span>
        )}
        <br />
        <b>Username:</b> <span className="wd-login-id">{user.username}</span>
        <br />
        <b>Email:</b> <span className="wd-email">{user.email || "None"}</span>
        <br />
        <b>Phone:</b> <span className="wd-phone">{user.phone || "None"}</span>
        <br />
        <b>Bio:</b> <span className="wd-bio">{user.bio || "None"}</span>
      </div>
      <hr className="my-3" />
      {uid === currentUser?._id ? (
        <p className="m-0 text-sm text-stone-500">This is you, so it can&apos;t be deleted here.</p>
      ) : confirmDelete ? (
        <div className="flex items-center justify-end gap-2 text-sm">
          <span>Delete {user.username}?</span>
          <button
            onClick={removeUser}
            type="button"
            className="wd-confirm-delete cursor-pointer rounded bg-red-600 px-3 py-1 text-white"
          >
            Yes, delete
          </button>
          <button
            onClick={() => setConfirmDelete(false)}
            type="button"
            className="cursor-pointer rounded bg-stone-200 px-3 py-1"
          >
            No
          </button>
        </div>
      ) : (
        <div className="flex justify-end gap-2 text-sm">
          <button
            onClick={onClose}
            type="button"
            className="wd-cancel cursor-pointer rounded bg-stone-200 px-3 py-1"
          >
            Cancel
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            type="button"
            className="wd-delete cursor-pointer rounded bg-red-600 px-3 py-1 text-white"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

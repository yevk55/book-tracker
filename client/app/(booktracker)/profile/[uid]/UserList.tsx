import Link from "next/link";
import { FaUserCircle } from "react-icons/fa";
import type { User } from "../../account/AccountContext";

export default function UserList({
  users,
  emptyText,
}: {
  users: User[];
  emptyText: string;
}) {
  if (users.length === 0) {
    return <p className="m-0 text-stone-500">{emptyText}</p>;
  }
  return (
    <div className="wd-user-list overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-stone-300">
            <th className="p-2">Name</th>
            <th className="p-2">Username</th>
            <th className="p-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-stone-100">
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline align-middle text-3xl text-stone-400" />
                <span className="wd-first-name">{user.firstName}</span>{" "}
                <span className="wd-last-name">{user.lastName}</span>
              </td>
              <td className="wd-username p-2">
                <Link href={`/profile/${user._id}`} className="font-semibold hover:underline">
                  {user.username}
                </Link>
              </td>
              <td className="wd-role p-2">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

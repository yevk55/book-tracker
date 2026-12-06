import Link from "next/link";
import { FaUserCircle } from "react-icons/fa";
import type { User } from "../account/AccountContext";

export default function PeopleTable({
  users,
  onSelect,
}: {
  users: User[];
  onSelect: (uid: string) => void;
}) {
  if (users.length === 0) {
    return <p className="m-0 text-stone-500">No users match.</p>;
  }
  return (
    <div id="wd-people-table" className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-stone-300">
            <th className="p-2">Name</th>
            <th className="p-2">Username</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-stone-100">
              <td className="wd-full-name p-2 text-nowrap">
                <button
                  type="button"
                  onClick={() => onSelect(user._id)}
                  className="wd-select-user cursor-pointer border-0 bg-transparent p-0 text-left font-semibold text-emerald-900 hover:underline"
                >
                  <FaUserCircle className="me-2 inline align-middle text-3xl text-stone-400" />
                  <span className="wd-first-name">{user.firstName}</span>{" "}
                  <span className="wd-last-name">{user.lastName}</span>
                </button>
              </td>
              <td className="wd-username p-2">
                <Link href={`/profile/${user._id}`} className="hover:underline">
                  {user.username}
                </Link>
              </td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-email p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

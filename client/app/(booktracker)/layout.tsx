import { ReactNode } from "react";
import "./booktracker.css";
import BookTrackerNavigation from "./Navigation";

export default function BookTrackerLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div id="wd-booktracker" className="font-sans">
      <BookTrackerNavigation />
      <div className="p-4">
        {children}
      </div>
    </div>
  );
}

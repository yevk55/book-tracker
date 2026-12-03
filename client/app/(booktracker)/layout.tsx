import { ReactNode } from "react";
import "./booktracker.css";
import BookTrackerNavigation from "./Navigation";
import Session from "./account/Session";
import { AccountProvider } from "./account/AccountContext";

export default function BookTrackerLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <AccountProvider>
      <Session>
        <div id="wd-booktracker" className="font-sans">
          <BookTrackerNavigation />
          <div className="p-4">
            {children}
          </div>
        </div>
      </Session>
    </AccountProvider>
  );
}

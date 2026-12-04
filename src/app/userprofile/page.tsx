"use client";

import { useSelector } from "react-redux";
import ProfileDetails from "@/src/components/Profile/ProfileDetails";
import type { RootState } from "@/src/redux/store";

// Access is enforced by AuthGuard in the back-office shell.
export default function UserProfile() {
  const user = useSelector((s: RootState) => s.user);
  return <ProfileDetails user={user} />;
}

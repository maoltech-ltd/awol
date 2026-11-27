"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const token = useSelector((state: RootState) => state.user.token);
  // Wait for redux-persist to restore the session before deciding anything.
  const rehydrated = useSelector(
    (state: RootState & { _persist?: { rehydrated: boolean } }) => state._persist?.rehydrated ?? false
  );

  useEffect(() => {
    if (rehydrated && !token) {
      router.replace(`/signin?next=${encodeURIComponent(pathname)}`);
    }
  }, [rehydrated, token, pathname, router]);

  if (!rehydrated || !token) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        Checking your session…
      </div>
    );
  }
  return <>{children}</>;
}

"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { RootState } from "../redux/store";
import { AwolMark } from "./Brand/Logo";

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
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
        <motion.div animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <AwolMark size={56} animated={false} />
        </motion.div>
        Checking your session…
      </div>
    );
  }
  return <>{children}</>;
}

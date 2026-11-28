// Back-office routes that need a signed-in AWOL staff user.
// Plain module (no "use client") so server files like robots.ts can import it.
export const PROTECTED_PREFIXES = [
  "/dashboard",
  "/companies",
  "/customers",
  "/products",
  "/payments",
  "/defaulters",
  "/userprofile",
];

export function isProtectedPath(pathname: string) {
  return PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

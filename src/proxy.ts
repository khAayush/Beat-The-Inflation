import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

/**
 * Route protection for the admin area (Next 16 "proxy" convention,
 * formerly middleware). Unauthenticated requests to /admin/* are
 * redirected to /admin/login via the `authorized` callback.
 */
const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/admin/:path*"],
};

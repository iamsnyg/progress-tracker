import { withAuth } from "next-auth/middleware";

// More on how NextAuth.js middleware works: https://next-auth.js.org/configuration/nextjs#middleware
export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  // Matcher for all routes that should be protected
  // Protect all routes inside /(features), the root dashboard, but ignore api/auth, _next, static files, etc.
  matcher: [
    "/",
    "/dsa/:path*",
    "/applications/:path*",
    "/deep-work/:path*",
    "/learning/:path*",
    "/projects/:path*",
    "/review/:path*",
    "/system-design/:path*",
  ],
};

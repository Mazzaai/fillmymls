export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/dashboard/:path*", "/listings/:path*", "/settings/:path*"],
};

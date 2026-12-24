import { NextResponse, type NextRequest } from "next/server";
import { readSession, SESSION_COOKIE } from "@/lib/auth";

/** Runs before every page: without a valid login, the only page anyone gets is /login. */
export function proxy(request: NextRequest) {
  const loggedIn = readSession(request.cookies.get(SESSION_COOKIE)?.value) !== null;
  const { pathname } = request.nextUrl;
  const onLoginPage = pathname === "/login" || pathname === "/login/";

  if (!loggedIn && !onLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = pathname === "/" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  if (loggedIn && onLoginPage && request.method === "GET") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }
  const response = NextResponse.next();
  // Keeps shared caches from storing a private page and showing it to someone else.
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Everything except the scripts, styles and icon that the login page itself needs.
  matcher: ["/((?!_next/static/|_next/image|icon\\.svg$).*)"],
};

import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "upp_admin_session";

function seoRedirect(request, pathname) {
  const category = pathname.match(/^\/umrah\/category\/([a-z0-9-]+)\/?$/i);
  if (category) {
    return NextResponse.redirect(
      new URL(`/${category[1]}-umrah-package`, request.url),
      308,
    );
  }

  const star = pathname.match(/^\/umrah\/star\/([a-z0-9-]+)\/?$/i);
  if (star) {
    return NextResponse.redirect(
      new URL(`/${star[1]}-umrah-package`, request.url),
      308,
    );
  }

  const duration = pathname.match(/^\/umrah\/duration\/(\d+)-days\/?$/i);
  if (duration) {
    return NextResponse.redirect(
      new URL(`/${duration[1]}-days-umrah-package`, request.url),
      308,
    );
  }

  const city = pathname.match(/^\/umrah\/city\/([a-z0-9-]+)\/?$/i);
  if (city) {
    return NextResponse.redirect(
      new URL(`/${city[1]}-umrah-package`, request.url),
      308,
    );
  }

  const month = pathname.match(/^\/umrah\/month\/([a-z0-9-]+)\/?$/i);
  if (month) {
    return NextResponse.redirect(
      new URL(`/${month[1]}-umrah-package`, request.url),
      308,
    );
  }

  const hotelCategory = pathname.match(
    /^\/hotels\/category\/([a-z0-9-]+)\/?$/i,
  );
  if (hotelCategory) {
    return NextResponse.redirect(
      new URL(`/${hotelCategory[1]}-umrah-hotels`, request.url),
      308,
    );
  }

  return null;
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const legacy = seoRedirect(request, pathname);
  if (legacy) return legacy;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "");
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/umrah/category/:path*",
    "/umrah/star/:path*",
    "/umrah/duration/:path*",
    "/umrah/city/:path*",
    "/umrah/month/:path*",
    "/hotels/category/:path*",
  ],
};

import { NextResponse } from "next/server";

// DB/storage setup must NOT run per-request: it called Appwrite on every
// page load and errored (403 general_resource_blocked) when the Appwrite
// project was paused/blocked. Provisioning is a one-time setup step.
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

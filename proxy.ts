import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("IMMIGRA")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(
      process.env.LEXBRIDGE_JWT_SECRET!
    );

    const { payload } = await jwtVerify(token, secret);

    if (payload.authenticated !== true) {
      throw new Error("Unauthorized");
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(
      new URL("/login", request.url)
    );

    response.cookies.delete("IMMIGRA");

    return response;
  }
}

export const config = {
  matcher: ["/"],
};
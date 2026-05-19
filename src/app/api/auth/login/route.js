import { NextResponse } from "next/server";
export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const envUsername = process.env.ADMIN_USERNAME;
    const envPassword = process.env.ADMIN_PASSWORD;

    if (!envUsername || !envPassword) {
      return NextResponse.json(
        { error: "Admin credentials not configured on server." },
        { status: 500 }
      );
    }

    if (username === envUsername && password === envPassword) {
      // Create response
      const response = NextResponse.json({ success: true }, { status: 200 });

      // Set cookie (very simple auth for a personal site)
      // In production, you'd want to use a proper JWT or session token.
      response.cookies.set({
        name: "admin_session",
        value: "authenticated",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 1 week
      });

      return response;
    }

    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

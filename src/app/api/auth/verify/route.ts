import { NextRequest, NextResponse } from "next/server";
import { createSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  console.log("\n========== 🔐 SSO VERIFY START ==========");

  try {
    const body = await request.json();
    console.log("📥 [1/5] Received body:", JSON.stringify(body));

    const { code } = body;

    if (!code) {
      console.log("❌ [FAIL] No code provided in request body");
      return NextResponse.json(
        { success: false, error: "Verification code is required" },
        { status: 400 },
      );
    }

    console.log("🔑 [2/5] Code extracted:", code);

    // Call the Core Identity API
    const coreApiUrl = process.env.CORE_API_URL || "http://localhost:3000";
    const targetUrl = `${coreApiUrl}/auth/verify-code`;
    console.log("🌐 [3/5] Calling Core API:", targetUrl);

    const verifyResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    console.log(
      "📡 [4/5] Core API responded:",
      verifyResponse.status,
      verifyResponse.statusText,
    );

    if (!verifyResponse.ok) {
      const errorData = await verifyResponse.json().catch(() => ({}));
      console.log("❌ [FAIL] Core API error:", JSON.stringify(errorData));
      return NextResponse.json(
        {
          success: false,
          error: errorData.message || "Failed to verify code with Core API",
        },
        { status: verifyResponse.status },
      );
    }

    const responseData = await verifyResponse.json();
    console.log(
      "✅ [5/5] Core API success, user data:",
      JSON.stringify(responseData, null, 2),
    );

    const { user: userData } = responseData;

    // Create session cookie with the user data from Core API
    await createSession(userData);
    console.log("🍪 Session cookie created for:", userData?.email || "unknown");
    console.log("========== ✅ SSO VERIFY DONE ==========\n");

    return NextResponse.json({ success: true, user: userData });
  } catch (error) {
    console.error("❌ [EXCEPTION] Auth verification error:", error);
    console.log("========== ❌ SSO VERIFY FAILED ==========\n");
    return NextResponse.json(
      { success: false, error: "Internal server error during verification" },
      { status: 500 },
    );
  }
}

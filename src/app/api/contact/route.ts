import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() || "General Inquiry";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      return NextResponse.json({
        ok: true,
        mode: "mailto-fallback",
        message: "Email service key not configured; falling back to mail client.",
      });
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "User-Agent": "Mozilla/5.0 (compatible; PortfolioContact/1.0)",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${service} — from ${name}`,
          from_name: name,
          email,
          replyto: email,
          message: `Topic: ${service}\n\n${message}`,
        }),
      });

      const raw = await res.text();
      let data: { success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(raw) as { success?: boolean; message?: string };
      } catch {
        // Web3Forms free tier uses Cloudflare which can block server-side fetch;
        // hand off to browser submission where Web3Forms expects it.
        return NextResponse.json({
          ok: true,
          mode: "client-web3forms",
          accessKey,
        });
      }

      if (!res.ok || !data.success) {
        return NextResponse.json({
          ok: true,
          mode: "client-web3forms",
          accessKey,
        });
      }

      return NextResponse.json({
        ok: true,
        mode: "web3forms",
        message: "Message sent! I will get back to you soon.",
      });
    } catch {
      return NextResponse.json({
        ok: true,
        mode: "client-web3forms",
        accessKey,
      });
    }
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

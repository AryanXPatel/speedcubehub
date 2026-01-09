import { NextRequest, NextResponse } from "next/server";

// Newsletter subscription API route
// Uses Resend Audiences when configured, falls back to console logging

interface NewsletterSubscription {
  email: string;
}

// Basic email validation
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Rate limiting (basic in-memory, reset on server restart)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT = 3; // Max subscription attempts per IP
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now - record.timestamp > RATE_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }

  if (record.count >= RATE_LIMIT) {
    return true;
  }

  record.count++;
  return false;
}

// Track subscribed emails (in-memory, for demo - use database in production)
const subscribedEmails = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";

    // Check rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse request body
    const body: NewsletterSubscription = await request.json();
    const { email } = body;

    // Validate email
    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Check if already subscribed (basic deduplication)
    if (subscribedEmails.has(normalizedEmail)) {
      // Return success anyway to prevent email enumeration
      return NextResponse.json({
        success: true,
        message: "Thank you for subscribing!",
      });
    }

    // Check if Resend is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendAudienceId = process.env.RESEND_AUDIENCE_ID;

    if (resendApiKey && resendAudienceId) {
      // Add to Resend audience
      const response = await fetch(
        `https://api.resend.com/audiences/${resendAudienceId}/contacts`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            email: normalizedEmail,
            unsubscribed: false,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        // If contact already exists, that's fine
        if (errorData.name !== "validation_error") {
          console.error("Resend Audience API error:", errorData);
          throw new Error("Failed to subscribe");
        }
      }

      console.log(`[Newsletter] Added ${normalizedEmail} to Resend audience`);
    } else {
      // Development fallback - log to console
      console.log("=".repeat(50));
      console.log("[Newsletter Subscription]");
      console.log("=".repeat(50));
      console.log(`Email: ${normalizedEmail}`);
      console.log(`Timestamp: ${new Date().toISOString()}`);
      console.log("=".repeat(50));
      console.log(
        "\n⚠️  RESEND_API_KEY or RESEND_AUDIENCE_ID not configured.\n" +
          "Email stored in memory only (will be lost on server restart).\n" +
          "Set these env vars to enable persistent newsletter subscriptions:\n" +
          "  RESEND_API_KEY=re_xxxxxxxxxxxx\n" +
          "  RESEND_AUDIENCE_ID=aud_xxxxxxxxxxxx\n"
      );
    }

    // Track subscription
    subscribedEmails.add(normalizedEmail);

    // Optionally send welcome email with discount code
    if (resendApiKey) {
      // Send welcome email with discount code
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "SpeedCubeHub <onboarding@resend.dev>", // Use verified domain in production
          to: [normalizedEmail],
          subject: "Welcome to SpeedCubeHub! Here's your 10% off code 🎉",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h1 style="color: #1a1a1a;">Welcome to SpeedCubeHub! 🎲</h1>
              <p style="color: #4a4a4a; font-size: 16px;">
                Thanks for subscribing to our newsletter. As promised, here's your exclusive discount code:
              </p>
              <div style="background: linear-gradient(135deg, #6e0a1e 0%, #a91b32 100%); color: white; padding: 20px 30px; border-radius: 12px; text-align: center; margin: 30px 0;">
                <p style="margin: 0; font-size: 14px; opacity: 0.9;">YOUR DISCOUNT CODE</p>
                <p style="margin: 10px 0 0 0; font-size: 32px; font-weight: bold; letter-spacing: 4px;">WELCOME10</p>
              </div>
              <p style="color: #4a4a4a; font-size: 16px;">
                Use this code at checkout to get <strong>10% off</strong> your first order!
              </p>
              <div style="margin: 30px 0;">
                <a href="https://speedcubehub.ae/shop" style="display: inline-block; background: #6e0a1e; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold;">
                  Start Shopping →
                </a>
              </div>
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 30px 0;" />
              <p style="color: #999; font-size: 12px;">
                You're receiving this email because you subscribed to the SpeedCubeHub newsletter.
                <br /><br />
                SpeedCubeHub - UAE's Premium Speedcube Retailer
              </p>
            </div>
          `,
        }),
      }).catch((err) => {
        // Don't fail the subscription if welcome email fails
        console.error("Failed to send welcome email:", err);
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing!",
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again later." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";

// Contact form API route
// Uses Resend for email delivery when RESEND_API_KEY is configured
// Falls back to console logging for development/testing

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Basic email validation
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Rate limiting (basic in-memory, reset on server restart)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT = 5; // Max requests per IP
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
    const body: ContactFormData = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate name length
    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Name must be between 2 and 100 characters" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Validate subject length
    if (subject.length < 3 || subject.length > 200) {
      return NextResponse.json(
        { error: "Subject must be between 3 and 200 characters" },
        { status: 400 }
      );
    }

    // Validate message length
    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { error: "Message must be between 10 and 5000 characters" },
        { status: 400 }
      );
    }

    // Sanitize inputs (basic XSS prevention)
    const sanitize = (str: string) =>
      str.replace(/[<>]/g, "").trim();

    const sanitizedData = {
      name: sanitize(name),
      email: sanitize(email),
      subject: sanitize(subject),
      message: sanitize(message),
    };

    // Check if Resend is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "support@speedcubehub.ae";

    if (resendApiKey) {
      // Send email using Resend
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "SpeedCubeHub Contact <onboarding@resend.dev>", // Use verified domain in production
          to: [contactEmail],
          reply_to: sanitizedData.email,
          subject: `[Contact Form] ${sanitizedData.subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1a1a1a;">New Contact Form Submission</h2>
              <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Name:</strong> ${sanitizedData.name}</p>
                <p><strong>Email:</strong> ${sanitizedData.email}</p>
                <p><strong>Subject:</strong> ${sanitizedData.subject}</p>
              </div>
              <h3 style="color: #1a1a1a;">Message:</h3>
              <div style="background: #fff; border: 1px solid #e5e5e5; padding: 20px; border-radius: 8px;">
                <p style="white-space: pre-wrap;">${sanitizedData.message}</p>
              </div>
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 30px 0;" />
              <p style="color: #666; font-size: 12px;">
                This email was sent from the SpeedCubeHub contact form.<br />
                Reply directly to this email to respond to the customer.
              </p>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Resend API error:", errorData);
        throw new Error("Failed to send email");
      }

      console.log(`[Contact Form] Email sent to ${contactEmail} from ${sanitizedData.email}`);
    } else {
      // Development fallback - log to console
      console.log("=".repeat(50));
      console.log("[Contact Form Submission]");
      console.log("=".repeat(50));
      console.log(`Name: ${sanitizedData.name}`);
      console.log(`Email: ${sanitizedData.email}`);
      console.log(`Subject: ${sanitizedData.subject}`);
      console.log(`Message:\n${sanitizedData.message}`);
      console.log("=".repeat(50));
      console.log(
        "\n⚠️  RESEND_API_KEY not configured - email not actually sent.\n" +
          "Set RESEND_API_KEY in .env.local to enable email delivery.\n"
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}

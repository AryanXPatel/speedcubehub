"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "@/i18n/navigation";
import {
  Mail01Icon,
  Call02Icon,
  Location01Icon,
  WhatsappIcon,
  Clock01Icon,
  SentIcon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      toast.success("Message sent successfully!");
      // Reset form
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to send message";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--neutral-900)] mb-4">
                Contact Us
              </h1>
              <p className="text-[var(--neutral-600)] max-w-2xl mx-auto">
                Have a question about an order, product, or just want to say hi?
                We're here to help and usually respond within a few hours.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-[var(--neutral-50)] rounded-2xl p-6 border border-[var(--neutral-200)]">
                  <h2 className="text-lg font-semibold text-[var(--neutral-900)] mb-6">
                    Get in Touch
                  </h2>

                  <div className="space-y-5">
                    <a
                      href="https://wa.me/+97150XXXXXXX"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                        <HugeiconsIcon icon={WhatsappIcon} className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-[var(--neutral-900)] group-hover:text-[var(--burgundy-600)] transition-colors">
                          WhatsApp (Fastest)
                        </div>
                        <div className="text-sm text-[var(--neutral-500)]">+971 50 XXX XXXX</div>
                      </div>
                    </a>

                    <a
                      href="mailto:support@speedcubehub.ae"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[var(--burgundy-100)] flex items-center justify-center shrink-0">
                        <HugeiconsIcon icon={Mail01Icon} className="w-5 h-5 text-[var(--burgundy-600)]" />
                      </div>
                      <div>
                        <div className="font-medium text-[var(--neutral-900)] group-hover:text-[var(--burgundy-600)] transition-colors">
                          Email
                        </div>
                        <div className="text-sm text-[var(--neutral-500)]">support@speedcubehub.ae</div>
                      </div>
                    </a>

                    <a
                      href="tel:+97150XXXXXXX"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                        <HugeiconsIcon icon={Call02Icon} className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-[var(--neutral-900)] group-hover:text-[var(--burgundy-600)] transition-colors">
                          Phone
                        </div>
                        <div className="text-sm text-[var(--neutral-500)]">+971 50 XXX XXXX</div>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                        <HugeiconsIcon icon={Location01Icon} className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="font-medium text-[var(--neutral-900)]">
                          Location
                        </div>
                        <div className="text-sm text-[var(--neutral-500)]">Dubai, UAE</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[var(--neutral-50)] rounded-2xl p-6 border border-[var(--neutral-200)]">
                  <div className="flex items-center gap-3 mb-3">
                    <HugeiconsIcon icon={Clock01Icon} className="w-5 h-5 text-[var(--neutral-400)]" />
                    <h3 className="font-medium text-[var(--neutral-900)]">Business Hours</h3>
                  </div>
                  <div className="text-sm text-[var(--neutral-600)] space-y-1">
                    <p>Saturday - Thursday: 9AM - 9PM</p>
                    <p>Friday: 2PM - 9PM</p>
                    <p className="text-[var(--neutral-500)] mt-2">WhatsApp available 24/7</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)]">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <HugeiconsIcon icon={SentIcon} className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--neutral-900)] mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-[var(--neutral-600)] mb-6">
                        Thanks for reaching out. We'll get back to you within a few hours.
                      </p>
                      <Button onClick={() => setSubmitted(false)} variant="outline">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-lg font-semibold text-[var(--neutral-900)] mb-6">
                        Send us a Message
                      </h2>
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="name" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                              Name
                            </label>
                            <input
                              type="text"
                              id="name"
                              required
                              value={formState.name}
                              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                              className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                              placeholder="Your name"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                              Email
                            </label>
                            <input
                              type="email"
                              id="email"
                              required
                              value={formState.email}
                              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                              className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                            Subject
                          </label>
                          <input
                            type="text"
                            id="subject"
                            required
                            value={formState.subject}
                            onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                            placeholder="How can we help?"
                          />
                        </div>
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                            Message
                          </label>
                          <textarea
                            id="message"
                            required
                            rows={5}
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all resize-none"
                            placeholder="Tell us more..."
                          />
                        </div>
                        {error && (
                          <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                            <p className="text-sm text-red-600">{error}</p>
                          </div>
                        )}
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto px-8"
                        >
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

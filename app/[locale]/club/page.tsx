"use client";

import { useState } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  UserGroupIcon,
  Award01Icon,
  Discount01Icon,
  Calendar01Icon,
  Location01Icon,
  CheckmarkCircle01Icon,
  SentIcon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";

export default function ClubPage() {
  const [formState, setFormState] = useState({
    clubName: "",
    contactName: "",
    email: "",
    phone: "",
    location: "",
    memberCount: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const benefits = [
    {
      icon: Discount01Icon,
      title: "Club Discounts",
      description: "Exclusive pricing for registered clubs and their members.",
    },
    {
      icon: Award01Icon,
      title: "Competition Support",
      description: "Prizes and sponsorship opportunities for local competitions.",
    },
    {
      icon: Calendar01Icon,
      title: "Event Collaboration",
      description: "Partner with us on meetups, workshops, and tournaments.",
    },
    {
      icon: UserGroupIcon,
      title: "Community Access",
      description: "Connect with other clubs and cubers across the UAE.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[var(--neutral-900)] to-[var(--burgundy-900)] text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Speedcubing Club Registration
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Register your club and unlock exclusive benefits for your members.
              Let's grow the UAE cubing community together!
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--neutral-900)] text-center mb-12">
              Club Benefits
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[var(--burgundy-100)] mb-4">
                    <HugeiconsIcon icon={benefit.icon} className="w-7 h-7 text-[var(--burgundy-600)]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--neutral-900)] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-[var(--neutral-600)]">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What You Get */}
        <div className="bg-[var(--neutral-50)] py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-[var(--neutral-900)] text-center mb-8">
              Registered Clubs Get
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                "10-15% discount on all products for members",
                "Early access to new arrivals and limited editions",
                "Free shipping on group orders over AED 300",
                "Priority customer support",
                "Featured on our website and social media",
                "Prizes for club competitions",
                "Training cube bundles at special rates",
                "Networking with other UAE clubs",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-white rounded-lg p-4 border border-[var(--neutral-200)]"
                >
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-[var(--neutral-700)]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <div className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-2xl">
            <div className="bg-[var(--neutral-50)] rounded-2xl p-6 md:p-8 border border-[var(--neutral-200)]">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <HugeiconsIcon icon={SentIcon} className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--neutral-900)] mb-2">
                    Registration Submitted!
                  </h3>
                  <p className="text-[var(--neutral-600)] mb-6">
                    Thanks for registering your club. We'll review your application and get back to you within 48 hours.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline">
                    Register Another Club
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-semibold text-[var(--neutral-900)] mb-6 text-center">
                    Register Your Club
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Club Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.clubName}
                          onChange={(e) => setFormState({ ...formState, clubName: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Contact Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.contactName}
                          onChange={(e) => setFormState({ ...formState, contactName: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="City, UAE"
                          value={formState.location}
                          onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                          Number of Members *
                        </label>
                        <select
                          required
                          value={formState.memberCount}
                          onChange={(e) => setFormState({ ...formState, memberCount: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all"
                        >
                          <option value="">Select...</option>
                          <option value="1-10">1-10 members</option>
                          <option value="11-25">11-25 members</option>
                          <option value="26-50">26-50 members</option>
                          <option value="50+">50+ members</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--neutral-700)] mb-2">
                        Tell us about your club
                      </label>
                      <textarea
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[var(--neutral-300)] focus:border-[var(--burgundy-500)] focus:ring-2 focus:ring-[var(--burgundy-100)] outline-none transition-all resize-none"
                        placeholder="When was your club founded? What activities do you organize? etc."
                      />
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? "Submitting..." : "Register Club"}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

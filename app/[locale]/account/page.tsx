"use client";

import { useState } from "react";
import { useAuthStore, useCustomer } from "@/lib/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import {
  UserIcon,
  Mail02Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Edit02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  const t = useTranslations("account");
  const customer = useCustomer();
  const { updateProfile, isLoading, error, clearError } = useAuthStore();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: customer?.firstName || "",
    lastName: customer?.lastName || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) clearError();
    if (success) setSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await updateProfile({
      firstName: formData.firstName || undefined,
      lastName: formData.lastName || undefined,
      phone: formData.phone || undefined,
    });

    if (result.success) {
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: customer?.firstName || "",
      lastName: customer?.lastName || "",
      email: customer?.email || "",
      phone: customer?.phone || "",
    });
    setIsEditing(false);
    if (error) clearError();
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--neutral-900)]">
            {t("profileTitle")}
          </h1>
          <p className="text-[var(--neutral-600)] text-sm mt-1">
            {t("profileSubtitle")}
          </p>
        </div>
        {!isEditing && (
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            <HugeiconsIcon icon={Edit02Icon} className="size-4 mr-2" />
            {t("edit")}
          </Button>
        )}
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-5" />
          <p className="text-sm font-medium">{t("profileUpdated")}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Profile Form */}
      <div className="bg-white rounded-2xl border border-[var(--neutral-200)] overflow-hidden">
        <div className="p-6 border-b border-[var(--neutral-200)]">
          <h2 className="font-semibold text-[var(--neutral-900)]">
            {t("personalInfo")}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--neutral-700)]">
                {t("firstName")}
              </label>
              {isEditing ? (
                <div className="relative">
                  <HugeiconsIcon icon={UserIcon} className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-[var(--neutral-400)]" />
                  <Input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="pl-10"
                    placeholder={t("firstName")}
                    disabled={isLoading}
                  />
                </div>
              ) : (
                <p className="text-[var(--neutral-900)] py-2.5">
                  {customer?.firstName || "-"}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--neutral-700)]">
                {t("lastName")}
              </label>
              {isEditing ? (
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder={t("lastName")}
                  disabled={isLoading}
                />
              ) : (
                <p className="text-[var(--neutral-900)] py-2.5">
                  {customer?.lastName || "-"}
                </p>
              )}
            </div>
          </div>

          {/* Email Field (read-only) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--neutral-700)]">
              {t("email")}
            </label>
            <div className="relative">
              <HugeiconsIcon icon={Mail02Icon} className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-[var(--neutral-400)]" />
              <Input
                value={customer?.email || ""}
                className="pl-10 bg-[var(--neutral-50)]"
                disabled
              />
            </div>
            <p className="text-xs text-[var(--neutral-500)]">
              {t("emailCannotChange")}
            </p>
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--neutral-700)]">
              {t("phone")}
            </label>
            {isEditing ? (
              <div className="relative">
                <HugeiconsIcon icon={Call02Icon} className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-[var(--neutral-400)]" />
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-10"
                  placeholder="+971 50 000 0000"
                  disabled={isLoading}
                />
              </div>
            ) : (
              <p className="text-[var(--neutral-900)] py-2.5">
                {customer?.phone || "-"}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex gap-3 pt-4 border-t border-[var(--neutral-200)]">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("saving")}
                  </span>
                ) : (
                  t("saveChanges")
                )}
              </Button>
              <Button type="button" variant="outline" onClick={handleCancel} disabled={isLoading}>
                {t("cancel")}
              </Button>
            </div>
          )}
        </form>
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-2xl border border-[var(--neutral-200)] overflow-hidden">
        <div className="p-6 border-b border-[var(--neutral-200)]">
          <h2 className="font-semibold text-[var(--neutral-900)]">
            {t("accountInfo")}
          </h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-[var(--neutral-100)]">
            <span className="text-sm text-[var(--neutral-600)]">{t("memberSince")}</span>
            <span className="text-sm font-medium text-[var(--neutral-900)]">
              {customer?.createdAt ? formatDate(customer.createdAt) : "-"}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-[var(--neutral-100)]">
            <span className="text-sm text-[var(--neutral-600)]">{t("totalOrders")}</span>
            <span className="text-sm font-medium text-[var(--neutral-900)]">
              {customer?.orders?.edges?.length || 0}
            </span>
          </div>

          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-[var(--neutral-600)]">{t("savedAddresses")}</span>
            <span className="text-sm font-medium text-[var(--neutral-900)]">
              {customer?.addresses?.edges?.length || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

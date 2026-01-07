"use client";

import { useState } from "react";
import { useAuthStore, useCustomer } from "@/lib/stores/auth-store";
import {
  customerAddressCreate,
  customerAddressUpdate,
  customerAddressDelete,
  customerDefaultAddressUpdate,
} from "@/lib/shopify-customer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTranslations } from "next-intl";
import {
  Location01Icon,
  Add01Icon,
  Edit02Icon,
  Delete02Icon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import type { CustomerAddress, AddressInput } from "@/types/auth";

export default function AddressesPage() {
  const t = useTranslations("account");
  const customer = useCustomer();
  const { accessToken, refreshCustomer } = useAuthStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const addresses = customer?.addresses?.edges?.map((edge) => edge.node) || [];
  const defaultAddressId = customer?.defaultAddress?.id;

  const emptyForm: AddressInput = {
    firstName: "",
    lastName: "",
    company: "",
    address1: "",
    address2: "",
    city: "",
    province: "",
    country: "United Arab Emirates",
    zip: "",
    phone: "",
  };

  const [formData, setFormData] = useState<AddressInput>(emptyForm);

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setFormData({
      ...emptyForm,
      firstName: customer?.firstName || "",
      lastName: customer?.lastName || "",
      phone: customer?.phone || "",
    });
    setError(null);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (address: CustomerAddress) => {
    setEditingAddress(address);
    setFormData({
      firstName: address.firstName || "",
      lastName: address.lastName || "",
      company: address.company || "",
      address1: address.address1 || "",
      address2: address.address2 || "",
      city: address.city || "",
      province: address.province || "",
      country: address.country || "United Arab Emirates",
      zip: address.zip || "",
      phone: address.phone || "",
    });
    setError(null);
    setIsDialogOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;

    setIsLoading(true);
    setError(null);

    try {
      if (editingAddress) {
        // Update existing address
        const result = await customerAddressUpdate(accessToken, editingAddress.id, formData);
        if (result.errors.length > 0) {
          setError(result.errors[0].message);
        } else {
          setSuccess(t("addressUpdated"));
          setIsDialogOpen(false);
          await refreshCustomer();
        }
      } else {
        // Create new address
        const result = await customerAddressCreate(accessToken, formData);
        if (result.errors.length > 0) {
          setError(result.errors[0].message);
        } else {
          setSuccess(t("addressAdded"));
          setIsDialogOpen(false);
          await refreshCustomer();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  const handleDelete = async (addressId: string) => {
    if (!accessToken || !confirm(t("confirmDeleteAddress"))) return;

    setIsLoading(true);
    try {
      const result = await customerAddressDelete(accessToken, addressId);
      if (result.errors.length > 0) {
        setError(result.errors[0].message);
      } else {
        setSuccess(t("addressDeleted"));
        await refreshCustomer();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  const handleSetDefault = async (addressId: string) => {
    if (!accessToken) return;

    setIsLoading(true);
    try {
      const result = await customerDefaultAddressUpdate(accessToken, addressId);
      if (result.errors.length > 0) {
        setError(result.errors[0].message);
      } else {
        setSuccess(t("defaultAddressSet"));
        await refreshCustomer();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--neutral-900)]">
            {t("addressesTitle")}
          </h1>
          <p className="text-[var(--neutral-600)] text-sm mt-1">
            {t("addressesSubtitle")}
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="w-full sm:w-auto">
          <HugeiconsIcon icon={Add01Icon} className="size-4 mr-2" />
          {t("addAddress")}
        </Button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-5" />
          <p className="text-sm font-medium">{success}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {addresses.length === 0 ? (
        // Empty State
        <div className="bg-white rounded-2xl border border-[var(--neutral-200)] p-8 sm:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--neutral-100)] flex items-center justify-center mx-auto mb-4">
            <HugeiconsIcon icon={Location01Icon} className="size-8 text-[var(--neutral-400)]" />
          </div>
          <h2 className="text-lg font-semibold text-[var(--neutral-900)] mb-2">
            {t("noAddresses")}
          </h2>
          <p className="text-[var(--neutral-600)] mb-6 max-w-sm mx-auto">
            {t("noAddressesDescription")}
          </p>
          <Button onClick={handleOpenAdd} className="w-full sm:w-auto">
            <HugeiconsIcon icon={Add01Icon} className="size-4 mr-2" />
            {t("addFirstAddress")}
          </Button>
        </div>
      ) : (
        // Addresses Grid
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => {
            const isDefault = address.id === defaultAddressId;

            return (
              <div
                key={address.id}
                className={cn(
                  "bg-white rounded-2xl border overflow-hidden",
                  isDefault ? "border-[var(--brand-500)]" : "border-[var(--neutral-200)]"
                )}
              >
                {/* Default Badge */}
                {isDefault && (
                  <div className="px-4 py-2 bg-[var(--brand-50)] text-[var(--brand-600)] text-sm font-medium flex items-center gap-2">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4" />
                    {t("defaultAddress")}
                  </div>
                )}

                <div className="p-4">
                  {/* Address Info */}
                  <div className="space-y-1 text-sm mb-4">
                    <p className="font-semibold text-[var(--neutral-900)]">
                      {address.firstName} {address.lastName}
                    </p>
                    {address.company && (
                      <p className="text-[var(--neutral-600)]">{address.company}</p>
                    )}
                    <p className="text-[var(--neutral-600)]">{address.address1}</p>
                    {address.address2 && (
                      <p className="text-[var(--neutral-600)]">{address.address2}</p>
                    )}
                    <p className="text-[var(--neutral-600)]">
                      {address.city}, {address.province} {address.zip}
                    </p>
                    <p className="text-[var(--neutral-600)]">{address.country}</p>
                    {address.phone && (
                      <p className="text-[var(--neutral-600)]">{address.phone}</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--neutral-200)]">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenEdit(address)}
                      disabled={isLoading}
                    >
                      <HugeiconsIcon icon={Edit02Icon} className="size-4 mr-1" />
                      {t("edit")}
                    </Button>

                    {!isDefault && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(address.id)}
                        disabled={isLoading}
                      >
                        {t("setAsDefault")}
                      </Button>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(address.id)}
                      disabled={isLoading}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <HugeiconsIcon icon={Delete02Icon} className="size-4 mr-1" />
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Address Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingAddress ? t("editAddress") : t("addAddress")}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("firstName")}</label>
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("lastName")}</label>
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Company */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("company")}</label>
              <Input
                name="company"
                value={formData.company}
                onChange={handleChange}
                disabled={isLoading}
              />
            </div>

            {/* Address 1 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("address1")}</label>
              <Input
                name="address1"
                value={formData.address1}
                onChange={handleChange}
                placeholder={t("address1Placeholder")}
                required
                disabled={isLoading}
              />
            </div>

            {/* Address 2 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("address2")}</label>
              <Input
                name="address2"
                value={formData.address2}
                onChange={handleChange}
                placeholder={t("address2Placeholder")}
                disabled={isLoading}
              />
            </div>

            {/* City & Province */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("city")}</label>
                <Input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("province")}</label>
                <Input
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  placeholder={t("provincePlaceholder")}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Country & Zip */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("country")}</label>
                <Input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("postalCode")}</label>
                <Input
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t("phone")}</label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+971 50 000 0000"
                disabled={isLoading}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t("saving")}
                  </span>
                ) : editingAddress ? (
                  t("updateAddress")
                ) : (
                  t("saveAddress")
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                disabled={isLoading}
              >
                {t("cancel")}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

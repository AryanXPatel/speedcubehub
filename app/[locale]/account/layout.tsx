import { AccountLayoutClient } from "./account-layout-client";

// Force dynamic rendering - account pages require authentication
export const dynamic = "force-dynamic";

interface AccountLayoutProps {
  children: React.ReactNode;
}

export default function AccountLayout({ children }: AccountLayoutProps) {
  return <AccountLayoutClient>{children}</AccountLayoutClient>;
}

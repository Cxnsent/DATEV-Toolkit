import type { ReactNode } from "react";
import { AppShell } from "@/components/app/AppShell";
import { ComplianceWarningBox } from "@/components/app/ComplianceWarningBox";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell><div className="space-y-4"><ComplianceWarningBox />{children}</div></AppShell>;
}

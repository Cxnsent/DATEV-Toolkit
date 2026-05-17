import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen"><Sidebar /><div className="flex-1 p-6">{children}</div></div>;
}

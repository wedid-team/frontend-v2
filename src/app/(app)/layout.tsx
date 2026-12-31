import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";

export default function ServiceLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}

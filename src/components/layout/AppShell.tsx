import type { ReactNode } from "react";
import type { ProfileMenuProps } from "@/components/layout/ProfileMenu";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

interface AppShellProps extends ProfileMenuProps {
  children: ReactNode;
}

export function AppShell({ children, profile, onLogout }: AppShellProps) {
  return (
    <div data-wedid-layout className="grid min-h-dvh grid-cols-[auto_minmax(0,1fr)] bg-wedid-gray-50 text-wedid-gray-900">
      <Sidebar />
      <div className="min-w-0">
        <TopBar profile={profile} onLogout={onLogout} />
        <main className="flow-root min-w-0 px-8">{children}</main>
      </div>
    </div>
  );
}

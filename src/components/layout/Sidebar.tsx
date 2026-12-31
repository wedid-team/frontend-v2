import { Suspense } from "react";
import { BrandLink } from "@/components/layout/BrandLink";
import { SidebarLinks, SidebarNavigation } from "@/components/layout/SidebarNavigation";

export function Sidebar() {
  return (
    <aside aria-label="서비스 사이드바" className="box-border flex w-58 max-w-[50vw] min-w-0 flex-col gap-6 border-0 border-r border-solid border-wedid-gray-100 bg-wedid-common-white px-4 pt-6">
      <div className="flex pl-2"><BrandLink href="/home" /></div>
      <Suspense fallback={<SidebarLinks />}>
        <SidebarNavigation />
      </Suspense>
    </aside>
  );
}

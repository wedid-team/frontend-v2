"use client";

import { usePathname } from "next/navigation";
import { BrandLink } from "@/components/layout/BrandLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

interface PublicHeaderProps {
  onLogin?: () => void;
}

export function PublicHeader({ onLogin }: PublicHeaderProps) {
  const isLanding = usePathname() === "/";

  return (
    <header
      aria-label="공개 페이지 헤더"
      data-wedid-layout
      className={cn(
        "box-border flex min-h-18 flex-wrap items-center justify-between gap-2 bg-wedid-common-white px-[min(60px,5vw)]",
        !isLanding && "border-b border-solid border-wedid-gray-50",
      )}
    >
      <BrandLink href="/" />
      {isLanding ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" disabled={!onLogin} onClick={onLogin}>로그인</Button>
          <Button href="/estimate" variant="primary" endIcon="ui/arrow-up-right" className="min-h-11 w-auto gap-1.5 rounded-full px-[17px] text-wedid-title-16 leading-5">
            결혼 비용 계산하기
          </Button>
        </div>
      ) : (
        <Button href="/" variant="ghost-icon" className="w-25 justify-start gap-1 rounded-xl px-3 text-wedid-gray-700">
          <Icon name="ui/chevron-left" size={18} monochrome />
          돌아가기
        </Button>
      )}
    </header>
  );
}

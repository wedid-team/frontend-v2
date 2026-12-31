"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export interface ProfileMenuProps {
  profile?: { displayName: string; partnerConnected?: boolean };
  onLogout?: () => void;
}

const MENU_ITEM = "w-full justify-start gap-3 rounded-lg px-3 py-0 text-wedid-label-14";

export function ProfileMenu({ profile, onLogout, plain = false }: ProfileMenuProps & { plain?: boolean }) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const name = profile?.displayName.trim();
  const partnerConnected = profile?.partnerConnected;

  useEffect(() => {
    if (!open) return;

    function closeOnPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setOpen(false);
        trigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnPointerDown);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnPointerDown);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={container} className="relative min-w-0">
      <Button
        variant={plain ? "secondary-icon" : "secondary"}
        aria-label="프로필 메뉴"
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "gap-2 rounded-xl pr-3 pl-2 text-wedid-label-14",
          !plain && "shadow-[0_2px_8px_#121a170f]",
        )}
        onClick={(event) => {
          trigger.current = event.currentTarget;
          setOpen((previous) => !previous);
        }}
      >
        {name && (
          <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-wedid-primary-100 text-wedid-caption-12 text-wedid-primary-600">
            {Array.from(name)[0]}
          </span>
        )}
        <span className="truncate">{name ? `${name} 님` : "내 정보"}</span>
        <Icon name="ui/chevron-down" size={16} monochrome className="text-wedid-gray-500" />
      </Button>

      <div id={panelId} hidden={!open} className="absolute top-full right-0 z-10 mt-2 w-65 max-w-[calc(100vw-2rem)] rounded-2xl bg-wedid-common-white shadow-[0_12px_28px_#11111424]">
        {(name || partnerConnected !== undefined) && (
          <div className="flex min-h-20 box-border items-center gap-3 border-0 border-b border-solid border-wedid-gray-100 px-5 py-4">
            {name && (
              <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-wedid-primary-100 text-wedid-label-14 text-wedid-primary-600">
                {Array.from(name)[0]}
              </span>
            )}
            <div className="min-w-0">
              {name && <p className="m-0 wrap-anywhere text-wedid-title-16">{name}</p>}
              {partnerConnected !== undefined && (
                <p className="m-0 text-wedid-caption-13 text-wedid-gray-500">
                  {partnerConnected ? "짝꿍과 연결된 상태예요" : "아직 짝꿍과 연결 전이에요"}
                </p>
              )}
            </div>
          </div>
        )}
        <div className="flex flex-col gap-1 px-2 pt-1 pb-2">
          <Button href="/profile" variant="ghost-icon" className={MENU_ITEM} onClick={() => setOpen(false)}>
            <Icon name="ui/user" size={20} monochrome className="text-wedid-gray-500" />
            내 정보
          </Button>
          <Button variant="ghost-icon" className={cn(MENU_ITEM, "disabled:text-wedid-gray-400")} disabled={!onLogout} onClick={onLogout}>
            <Icon name="ui/logout" size={20} monochrome className="text-wedid-gray-500" />
            로그아웃
          </Button>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/utils/cn";

const ICON_FILES = {
  "ui/alert": "ui/alert.svg",
  "ui/arrow-left": "ui/arrow-left-16.svg",
  "ui/arrow-right": "ui/arrow-right.svg",
  "ui/arrow-up-right": "ui/arrow-up-right.svg",
  "ui/bulb": "ui/bulb.svg",
  "ui/calendar": "ui/calendar.svg",
  "ui/ceiling-height": "ui/ceiling-height.svg",
  "ui/chat": "ui/chat.svg",
  "ui/check": "ui/check.svg",
  "ui/check-circle": "ui/check-circle.svg",
  "ui/chevron-down": "ui/chevron-down.svg",
  "ui/chevron-left": "ui/chevron-left-20.svg",
  "ui/chevron-right": "ui/chevron-right-20.svg",
  "ui/chevron-up": "ui/chevron-up.svg",
  "ui/clock": "ui/clock.svg",
  "ui/close": "ui/close.svg",
  "ui/dining": "ui/dining.svg",
  "ui/document": "ui/document.svg",
  "ui/edit": "ui/edit.svg",
  "ui/expand": "ui/expand-16.svg",
  "ui/flag": "ui/flag-16.svg",
  "ui/heart": "ui/heart.svg",
  "ui/home": "ui/home.svg",
  "ui/info": "ui/info.svg",
  "ui/location": "ui/location.svg",
  "ui/logout": "ui/logout.svg",
  "ui/menu": "ui/menu.svg",
  "ui/parking": "ui/parking.svg",
  "ui/plus": "ui/plus.svg",
  "ui/refresh": "ui/refresh-16.svg",
  "ui/route": "ui/route.svg",
  "ui/search": "ui/search.svg",
  "ui/share": "ui/share.svg",
  "ui/user": "ui/user.svg",
  "ui/users": "ui/users.svg",
  "ui/wallet": "ui/wallet.svg",
  "circle/alarm": "circle/alarm-32.svg",
  "circle/budget": "circle/budget.svg",
  "circle/checklist": "circle/checklist.svg",
  "circle/checklist-32": "circle/checklist-32.svg",
  "circle/dress": "circle/dress.svg",
  "circle/guests": "circle/guests.svg",
  "circle/location": "circle/location.svg",
  "circle/partner": "circle/partner.svg",
  "circle/schedule": "circle/schedule.svg",
  "circle/venue": "circle/venue.svg",
};

export type IconName = keyof typeof ICON_FILES;

interface IconAppearance {
  size?: number;
  alt?: string;
  className?: string;
}

type IconProps = IconAppearance & (
  | { name: IconName; monochrome?: false }
  | { name: Extract<IconName, `ui/${string}`>; monochrome: true }
);

export function Icon({ name, size = 24, alt = "", className, monochrome }: IconProps) {
  const src = `/icons/${ICON_FILES[name]}`;

  if (monochrome) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn("inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat", className)}
        style={{ width: size, height: size, maskImage: `url("${src}")` }}
      />
    );
  }

  return (
    <Image
      src={src}
      width={size}
      height={size}
      alt={alt}
      className={className}
      unoptimized
    />
  );
}

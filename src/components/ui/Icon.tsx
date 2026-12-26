import Image from "next/image";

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
  "ui/menu": "ui/menu.svg",
  "ui/parking": "ui/parking.svg",
  "ui/plus": "ui/plus.svg",
  "ui/refresh": "ui/refresh-16.svg",
  "ui/route": "ui/route.svg",
  "ui/search": "ui/search.svg",
  "ui/share": "ui/share.svg",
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

interface IconProps {
  name: IconName;
  size?: number;
  alt?: string;
  className?: string;
}

export function Icon({ name, size = 24, alt = "", className }: IconProps) {
  return (
    <Image
      src={`/icons/${ICON_FILES[name]}`}
      width={size}
      height={size}
      alt={alt}
      className={className}
      unoptimized
    />
  );
}

import Image from "next/image";
import Link from "next/link";

export function BrandLink({ href }: { href: "/" | "/home" }) {
  return (
    <Link
      href={href}
      className="inline-flex h-8 w-[81px] max-w-full items-center rounded-sm no-underline focus-visible:outline-2 focus-visible:outline-wedid-primary-600"
    >
      <Image src="/brand/wedid-wordmark.svg" alt="Wedid" width={81} height={32} className="h-auto max-w-full" unoptimized />
    </Link>
  );
}

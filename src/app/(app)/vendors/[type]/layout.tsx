import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { VendorType } from "@/types/vendor";

const VENDOR_TYPES = {
  venue: true,
  studio: true,
  dress: true,
  makeup: true,
} satisfies Record<VendorType, true>;

export function generateStaticParams() {
  return Object.keys(VENDOR_TYPES).map((type) => ({ type }));
}

export default function VendorTypeLayout(props: LayoutProps<"/vendors/[type]">) {
  return (
    <Suspense fallback={null}>
      <VendorTypeContent {...props} />
    </Suspense>
  );
}

async function VendorTypeContent({ children, params }: LayoutProps<"/vendors/[type]">) {
  const { type } = await params;

  if (!Object.hasOwn(VENDOR_TYPES, type)) notFound();

  return children;
}

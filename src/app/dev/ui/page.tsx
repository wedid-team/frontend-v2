import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FormControlsPreview } from "@/app/dev/ui/FormControlsPreview";
import { DrawerPreview, ToastPreview } from "@/app/dev/ui/OverlayFeedbackPreview";
import { DialogPreview, IconButtonPreview } from "@/app/dev/ui/PreviewControls";
import { SdmRecommendationPreview } from "@/app/dev/ui/SdmRecommendationPreview";
import { WeddingConditionsPreview } from "@/app/dev/ui/WeddingConditionsPreview";
import { ProfileMenu } from "@/components/layout/ProfileMenu";
import { Badge, BudgetFitBadge } from "@/components/ui/Badge";
import { Button, type ButtonProps } from "@/components/ui/Button";

const BUTTON_SAMPLES: Array<{
  title: string;
  props: Pick<ButtonProps, "variant" | "startIcon" | "endIcon" | "disabled" | "className">;
}> = [
  { title: "Primary", props: { variant: "primary" } },
  { title: "Secondary Large", props: { variant: "secondary-large" } },
  { title: "Secondary", props: { variant: "secondary" } },
  { title: "Secondary Icon", props: { variant: "secondary-icon", startIcon: "ui/edit" } },
  { title: "Small", props: { variant: "small", endIcon: "ui/chevron-down" } },
  { title: "Pill Dark", props: { variant: "pill-dark", endIcon: "ui/arrow-up-right", className: "w-20" } },
  { title: "Pill Light", props: { variant: "pill-light", endIcon: "ui/arrow-up-right", className: "w-20" } },
  { title: "Chip", props: { variant: "chip", startIcon: "ui/edit" } },
  { title: "Ghost Icon", props: { variant: "ghost-icon", startIcon: "ui/close" } },
  { title: "Primary · Disabled", props: { variant: "primary", disabled: true } },
];

export const metadata: Metadata = {
  title: "공통 UI 검증 | Wedid",
  robots: { index: false },
};

interface PreviewSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

function PreviewSection({ id, title, children }: PreviewSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="min-w-0 rounded-2xl border border-solid border-wedid-gray-100 bg-wedid-common-white p-6 sm:p-8"
    >
      <h2 id={titleId} className="m-0 mb-5 text-wedid-title-20">{title}</h2>
      {children}
    </section>
  );
}

export default function UiPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main lang="ko" className="flex-1 bg-wedid-gray-25 px-4 py-10 text-wedid-gray-900 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <h1 className="m-0 mb-8 text-wedid-heading-32">공통 UI 검증</h1>

        <div className="flex flex-col gap-5">
          <PreviewSection id="sdm-recommendation" title="스드메 예산대와 추천 조합">
            <SdmRecommendationPreview />
          </PreviewSection>

          <PreviewSection id="wedding-conditions" title="결혼 조건 입력">
            <WeddingConditionsPreview />
          </PreviewSection>

          <PreviewSection id="form-controls" title="입력 및 선택">
            <FormControlsPreview />
          </PreviewSection>

          <PreviewSection id="button" title="Button">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {BUTTON_SAMPLES.map(({ title, props }) => (
                <figure key={title} className="m-0 min-w-0">
                  <figcaption className="mb-2 text-wedid-caption-13 text-wedid-gray-600">{title}</figcaption>
                  <Button {...props}>버튼</Button>
                </figure>
              ))}
            </div>
          </PreviewSection>

          <div className="grid gap-5 md:grid-cols-2">
            <PreviewSection id="badge" title="Badge">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5 rounded-lg bg-wedid-gray-25 px-3 py-2">
                  <Badge>추천</Badge>
                  <Badge variant="photo">추천</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <BudgetFitBadge status="within">예산 안에 들어와요</BudgetFitBadge>
                  <BudgetFitBadge status="over">예산을 조금 넘어요</BudgetFitBadge>
                  <BudgetFitBadge status="way-over">예산을 크게 넘어요</BudgetFitBadge>
                  <BudgetFitBadge status="neutral">예산 미정</BudgetFitBadge>
                </div>
              </div>
            </PreviewSection>

            <PreviewSection id="dialog" title="Dialog">
              <DialogPreview />
            </PreviewSection>

            <PreviewSection id="drawer" title="Drawer">
              <DrawerPreview />
            </PreviewSection>

            <PreviewSection id="toast" title="Toast">
              <ToastPreview />
            </PreviewSection>

            <PreviewSection id="icon-button" title="IconButton">
              <IconButtonPreview />
            </PreviewSection>

            <PreviewSection id="profile-menu" title="ProfileMenu">
              <div className="flex justify-end">
                <ProfileMenu profile={{ displayName: "김웨딧", partnerConnected: false }} />
              </div>
            </PreviewSection>
          </div>
        </div>
      </div>
    </main>
  );
}

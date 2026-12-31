"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WeddingConditionDrawer } from "@/features/wedding-conditions/WeddingConditionDrawer";
import { WeddingConditionForm, type WeddingConditionFormOptions } from "@/features/wedding-conditions/WeddingConditionForm";
import { createWeddingConditionDraft } from "@/features/wedding-conditions/weddingConditionDraft";
import type { EstimateInput } from "@/types/estimate";

const PREVIEW_OPTIONS = {
  regions: [
    { value: "preview-region-1", label: "서울 강남권 외" },
    { value: "preview-region-2", label: "경기" },
  ],
  guests: [
    { value: { kind: "band", bandId: "preview-guest-1" }, label: "150~200명" },
    { value: { kind: "band", bandId: "preview-guest-2" }, label: "200~250명" },
    { value: { kind: "unknown" }, label: "아직 모르겠어요" },
  ],
  date: {
    years: [
      { value: "2027", label: "2027년" },
      { value: "2028", label: "2028년" },
    ],
    months: [
      { value: "10", label: "10월" },
      { value: "11", label: "11월" },
    ],
  },
} satisfies WeddingConditionFormOptions;

const EXISTING_INPUT = {
  conditions: {
    regionId: "preview-region-1",
    guestCount: { kind: "band", bandId: "preview-guest-1" },
    weddingDate: { kind: "month", month: "2027-10" },
  },
  budget: 30_000_000,
} satisfies EstimateInput;

export function WeddingConditionsPreview() {
  const [initial, setInitial] = useState(() => createWeddingConditionDraft());
  const [existing, setExisting] = useState(() => createWeddingConditionDraft(EXISTING_INPUT));
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<EstimateInput | null>(null);
  const [failure, setFailure] = useState(false);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="min-w-0">
        <h3 className="mt-0 mb-4 text-wedid-title-16">초기 입력</h3>
        <WeddingConditionForm
          id="preview-wedding-conditions"
          value={initial}
          options={PREVIEW_OPTIONS}
          onChange={setInitial}
          onSubmit={setResult}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setInitial((draft) => ({
            ...draft, weddingDate: { ...draft.weddingDate, kind: "undecided" },
          }))}>
            미정 입력 예시
          </Button>
          <Button type="submit" form="preview-wedding-conditions" variant="secondary">제출값 확인</Button>
        </div>
      </div>

      <div className="min-w-0">
        <h3 className="mt-0 mb-4 text-wedid-title-16">기존 조건 수정</h3>
        <Button variant="secondary" onClick={() => setOpen(true)}>조건 수정 열기</Button>
        {result && (
          <output className="mt-4 block max-w-full rounded-lg bg-wedid-gray-25 p-3 text-wedid-caption-13 whitespace-pre-wrap wrap-anywhere">
            {JSON.stringify(result, null, 2)}
          </output>
        )}
        <WeddingConditionDrawer
          open={open}
          onOpenChange={setOpen}
          description={"바꾼 조건으로 예상 비용을 다시 계산해요.\n질문 화면으로 돌아가지 않아요."}
          submitLabel="이 조건으로 다시 계산"
          value={existing}
          options={PREVIEW_OPTIONS}
          onChange={(draft) => {
            setExisting(draft);
            setFailure(false);
          }}
          errors={failure ? { form: "제출 실패 예시예요. 입력한 조건은 그대로 유지돼요." } : undefined}
          onSubmit={(input) => {
            setResult(input);
            setFailure(true);
          }}
        />
      </div>
    </div>
  );
}

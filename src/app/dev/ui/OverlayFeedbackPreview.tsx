"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Drawer } from "@/components/ui/Drawer";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Toast, type ToastProps } from "@/components/ui/Toast";

export function DrawerPreview() {
  const [open, setOpen] = useState(false);
  const [holdClose, setHoldClose] = useState(false);

  function requestOpenChange(nextOpen: boolean) {
    if (nextOpen || !holdClose) setOpen(nextOpen);
  }

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Drawer 열기</Button>
      <Drawer
        open={open}
        onOpenChange={requestOpenChange}
        title="입력 패널"
        description={"공통 입력 컴포넌트와 함께 사용할 수 있어요.\n닫기 요청을 보류하는 동작도 확인할 수 있어요."}
        actions={(
          <>
            <Button variant="secondary-large" className="w-auto" onClick={() => requestOpenChange(false)}>취소</Button>
            <Button className="min-w-0 flex-1" onClick={() => requestOpenChange(false)}>확인</Button>
          </>
        )}
      >
        <div className="flex flex-col gap-6">
          <Field id="preview-drawer-input" label="입력 예시">
            {(control) => <Input {...control} placeholder="내용을 입력해 주세요" />}
          </Field>
          <Field id="preview-drawer-select" label="선택 예시">
            {(control) => <Select {...control}><option>옵션 1</option><option>옵션 2</option></Select>}
          </Field>
          <Checkbox label="닫기 요청 보류" checked={holdClose} onChange={(event) => setHoldClose(event.currentTarget.checked)} />
        </div>
      </Drawer>
    </>
  );
}

const TOAST_MESSAGES = {
  success: "작업을 완료했어요",
  error: "저장하지 못했어요",
  info: "다른 옵션을 선택할 수 있어요.",
} satisfies Record<ToastProps["variant"], string>;

export function ToastPreview() {
  const [variant, setVariant] = useState<ToastProps["variant"] | null>(null);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setVariant("success")}>성공 표시</Button>
        <Button variant="secondary" onClick={() => setVariant("error")}>실패 표시</Button>
        <Button variant="secondary" onClick={() => setVariant("info")}>안내 표시</Button>
        <Button variant="secondary" onClick={() => setVariant(null)} disabled={variant === null}>숨기기</Button>
      </div>
      <div className="mt-4 min-h-13">
        <Toast
          open={variant !== null}
          message={variant ? TOAST_MESSAGES[variant] : ""}
          variant={variant ?? "info"}
          action={variant === "error" ? { label: "다시 시도", onClick: () => setVariant("success") } : undefined}
        />
      </div>
    </>
  );
}

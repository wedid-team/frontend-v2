"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { IconButton } from "@/components/ui/IconButton";

const DIALOG_EXAMPLES = [
  {
    name: "할 일 삭제",
    title: "이 할 일을 지울까요?",
    description: "'상견례 장소 예약'을 체크리스트에서 지워요.",
    illustration: "/illustrations/dialog/delete-task.svg",
    cancel: "취소",
    confirm: "삭제",
  },
  {
    name: "남은 할 일",
    title: "남은 할 일이 1개 있어요",
    description: "그래도 이 단계를 완료할까요?",
    illustration: "/illustrations/dialog/remaining-task.svg",
    cancel: "취소",
    confirm: "완료하기",
  },
  {
    name: "완료 취소",
    title: "예식장 계약 완료를 취소할까요?",
    description: "진행중 상태로 돌아가요. 넣은 실제 금액은 지워지지 않고, 남은 예산 계산에서만 빠져요.",
    illustration: "/illustrations/dialog/undo-completion.svg",
    cancel: "닫기",
    confirm: "완료 취소",
    className: "[--dialog-description-width:360px]",
  },
];

export function IconButtonPreview() {
  const [pressed, setPressed] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg bg-wedid-gray-50 p-3">
      <IconButton icon="ui/close" label="짝꿍 초대 팝업 닫기" variant="surface" />
      <IconButton
        icon="ui/heart"
        label="선택 상태 검증"
        variant="surface"
        size="sm"
        aria-pressed={pressed}
        onClick={() => setPressed((current) => !current)}
      />
      <IconButton icon="ui/close" label="비활성 상태 검증" variant="surface" disabled />
    </div>
  );
}

export function DialogPreview() {
  const [example, setExample] = useState(DIALOG_EXAMPLES[0]);
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {DIALOG_EXAMPLES.map((item) => (
          <Button
            key={item.name}
            variant="secondary"
            onClick={() => {
              setExample(item);
              setOpen(true);
            }}
          >
            {item.name}
          </Button>
        ))}
      </div>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={example.title}
        description={example.description}
        className={example.className}
        illustration={(
          <Image src={example.illustration} width={200} height={115} alt="" unoptimized className="h-auto max-w-full" />
        )}
        actions={(
          <>
            <Button variant="secondary-large" onClick={() => setOpen(false)}>{example.cancel}</Button>
            <Button onClick={() => setOpen(false)}>{example.confirm}</Button>
          </>
        )}
      />
    </div>
  );
}

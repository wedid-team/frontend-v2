"use client";

import { useId } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import type { BudgetDraft } from "@/features/wedding-conditions/weddingConditionDraft";
import { cn } from "@/utils/cn";

export interface BudgetInputProps {
  value: BudgetDraft;
  onChange: (value: BudgetDraft) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function BudgetInput({ value, onChange, error, disabled, className }: BudgetInputProps) {
  const id = useId();
  const unitId = `${id}-unit`;

  return (
    <div className={cn("min-w-0", className)}>
      <Field id={id} label="예산" error={error} className="gap-3">
        {(control) => (
          <div className="relative">
            <Input
              {...control}
              aria-describedby={control["aria-describedby"] ? `${unitId} ${control["aria-describedby"]}` : unitId}
              className="pr-16"
              inputMode="decimal"
              placeholder="예산을 입력해 주세요"
              value={value.text}
              disabled={disabled || value.undecided}
              onChange={(event) => onChange({ ...value, text: event.currentTarget.value })}
            />
            <span id={unitId} className="pointer-events-none absolute top-1/2 right-[19px] -translate-y-1/2 text-wedid-body-15 font-medium tracking-[-0.2px] text-wedid-gray-500">
              만 원
            </span>
          </div>
        )}
      </Field>
      <Checkbox
        label="아직 없어요"
        shape="square"
        checked={value.undecided}
        disabled={disabled}
        onChange={(event) => onChange({ ...value, undecided: event.currentTarget.checked })}
        className="box-border mt-3 flex min-h-14 w-full gap-2 rounded-xl border border-solid border-wedid-gray-100 bg-wedid-common-white px-[15px] tracking-[-0.2px] has-checked:border-wedid-primary-400 has-checked:bg-wedid-primary-25 has-checked:text-wedid-primary-600 has-checked:inset-ring has-checked:inset-ring-wedid-primary-400 has-disabled:bg-wedid-gray-50"
      />
    </div>
  );
}

"use client";

import { useId } from "react";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { WeddingDateDraft } from "@/features/wedding-conditions/weddingConditionDraft";

export interface WeddingConditionOption {
  value: string;
  label: string;
}

export interface WeddingDateOptions {
  years: readonly WeddingConditionOption[];
  months: readonly WeddingConditionOption[];
}

export interface WeddingDateFieldProps {
  value: WeddingDateDraft;
  onChange: (value: WeddingDateDraft) => void;
  options: WeddingDateOptions;
  error?: string;
  disabled?: boolean;
}

export function WeddingDateField({ value, onChange, options, error, disabled }: WeddingDateFieldProps) {
  const id = useId();

  if (value.kind === "undecided") {
    return <p className="m-0 text-wedid-body-15 text-wedid-gray-500">예식 시기 미정</p>;
  }

  if (!value.kind) {
    return error ? <p role="alert" className="m-0 text-wedid-caption-13 text-wedid-danger-700">{error}</p> : null;
  }

  if (value.kind === "exact") {
    return (
      <Field id={id} label="예식 날짜" error={error} className="[&>label]:sr-only">
        {(control) => (
          <Input
            {...control}
            type="date"
            className="min-w-0"
            value={value.date}
            disabled={disabled}
            onInput={(event) => onChange({ ...value, date: event.currentTarget.value })}
          />
        )}
      </Field>
    );
  }

  return (
    <div className="grid grid-cols-2 items-start gap-2">
      <Field id={`${id}-year`} label="예식 연도" error={error} className="[&>label]:sr-only">
        {(control) => (
          <Select {...control} value={value.year} disabled={disabled} onChange={(event) => onChange({ ...value, year: event.currentTarget.value })}>
            <option value="" disabled>연도 선택</option>
            {options.years.map((year) => <option key={year.value} value={year.value}>{year.label}</option>)}
          </Select>
        )}
      </Field>
      <Field id={`${id}-month`} label="예식 월" className="[&>label]:sr-only">
        {(control) => (
          <Select
            {...control}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-year-message` : undefined}
            value={value.month}
            disabled={disabled}
            onChange={(event) => onChange({ ...value, month: event.currentTarget.value })}
          >
            <option value="" disabled>월 선택</option>
            {options.months.map((month) => <option key={month.value} value={month.value}>{month.label}</option>)}
          </Select>
        )}
      </Field>
    </div>
  );
}

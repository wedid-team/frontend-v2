"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { BudgetInput } from "@/features/wedding-conditions/BudgetInput";
import {
  WeddingDateField,
  type WeddingConditionOption,
  type WeddingDateOptions,
} from "@/features/wedding-conditions/WeddingDateField";
import {
  prepareWeddingConditionInput,
  type WeddingConditionDraft,
  type WeddingConditionErrors,
} from "@/features/wedding-conditions/weddingConditionDraft";
import type { EstimateInput } from "@/types/estimate";
import type { GuestCount } from "@/types/wedding-plan";
import { cn } from "@/utils/cn";

export interface WeddingConditionFormOptions {
  regions: readonly WeddingConditionOption[];
  guests: readonly { value: GuestCount; label: string }[];
  date: WeddingDateOptions;
}

export interface WeddingConditionFormProps {
  id: string;
  value: WeddingConditionDraft;
  options: WeddingConditionFormOptions;
  onChange: (draft: WeddingConditionDraft) => void;
  onSubmit: (input: EstimateInput) => void;
  errors?: WeddingConditionErrors;
  disabled?: boolean;
  submitDisabled?: boolean;
}

const DATE_MODES = [
  { kind: "exact", label: "날짜가 정해졌어요" },
  { kind: "month", label: "대략적인 달만" },
] as const;

function guestOptionValue(guest: GuestCount | null) {
  if (!guest) return "";
  return guest.kind === "unknown" ? "unknown" : `band:${guest.bandId}`;
}

export function WeddingConditionForm({
  id, value, options, onChange, onSubmit, errors, disabled, submitDisabled,
}: WeddingConditionFormProps) {
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const validation = attemptedSubmit ? prepareWeddingConditionInput(value) : undefined;
  const fieldErrors = { ...validation?.errors, ...errors };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || submitDisabled) return;

    setAttemptedSubmit(true);
    const result = prepareWeddingConditionInput(value);
    if (result.input) onSubmit(result.input);
  }

  return (
    <form id={id} noValidate onSubmit={handleSubmit}>
      <fieldset disabled={disabled} className="m-0 flex min-w-0 flex-col gap-6 border-0 p-0">
        <Field id={`${id}-region`} label="지역" error={fieldErrors.regionId} className="gap-3">
          {(control) => (
            <Select {...control} value={value.regionId ?? ""} onChange={(event) => onChange({ ...value, regionId: event.currentTarget.value || null })}>
              <option value="" disabled>지역을 선택해 주세요</option>
              {options.regions.map((region) => <option key={region.value} value={region.value}>{region.label}</option>)}
            </Select>
          )}
        </Field>

        <Field id={`${id}-guests`} label="하객 수" error={fieldErrors.guestCount} className="gap-3">
          {(control) => (
            <Select
              {...control}
              value={guestOptionValue(value.guestCount)}
              onChange={(event) => {
                const selected = event.currentTarget.value;
                const option = options.guests.find((guest) => guestOptionValue(guest.value) === selected);
                onChange({ ...value, guestCount: option?.value ?? null });
              }}
            >
              <option value="" disabled>하객 수를 선택해 주세요</option>
              {options.guests.map((guest) => {
                const key = guestOptionValue(guest.value);
                return <option key={key} value={key}>{guest.label}</option>;
              })}
            </Select>
          )}
        </Field>

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-3 p-0 text-wedid-label-14 tracking-[-0.2px]">예식 시기</legend>
          <div className="grid grid-cols-2 rounded-xl bg-wedid-gray-50 p-1">
            {DATE_MODES.map(({ kind, label }) => {
              const selected = value.weddingDate.kind === kind;
              return (
                <Button
                  key={kind}
                  variant="ghost-icon"
                  aria-pressed={selected}
                  className={cn(
                    "min-h-12 px-2 text-wedid-label-14 tracking-[-0.2px]",
                    selected && "bg-wedid-common-white shadow-[0_1px_3px_#121a1714] not-disabled:hover:bg-wedid-common-white",
                    !selected && "text-wedid-gray-500",
                  )}
                  onClick={() => onChange({ ...value, weddingDate: { ...value.weddingDate, kind } })}
                >
                  {label}
                </Button>
              );
            })}
          </div>
          {(value.weddingDate.kind || fieldErrors.weddingDate) && (
            <div className="mt-3">
              <WeddingDateField
                value={value.weddingDate}
                options={options.date}
                onChange={(weddingDate) => onChange({ ...value, weddingDate })}
                error={fieldErrors.weddingDate}
                disabled={disabled}
              />
            </div>
          )}
        </fieldset>

        <BudgetInput value={value.budget} onChange={(budget) => onChange({ ...value, budget })} error={fieldErrors.budget} disabled={disabled} />
        {fieldErrors.form && <p role="alert" className="m-0 text-wedid-body-14 text-wedid-danger-700">{fieldErrors.form}</p>}
      </fieldset>
    </form>
  );
}

"use client";

import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { WeddingConditionForm, type WeddingConditionFormProps } from "@/features/wedding-conditions/WeddingConditionForm";

export interface WeddingConditionDrawerProps extends Omit<WeddingConditionFormProps, "id"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  submitLabel: string;
  description?: string;
}

export function WeddingConditionDrawer({
  open, onOpenChange, submitLabel, description, ...formProps
}: WeddingConditionDrawerProps) {
  const id = useId();

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      title="조건 수정"
      description={description}
      actions={(
        <>
          <Button className="w-[121px]" variant="secondary-large" onClick={() => onOpenChange(false)}>취소</Button>
          <Button
            className="min-w-0 basis-36 flex-1"
            type="submit"
            form={id}
            disabled={formProps.disabled || formProps.submitDisabled}
          >
            {submitLabel}
          </Button>
        </>
      )}
    >
      <WeddingConditionForm {...formProps} id={id} />
    </Drawer>
  );
}

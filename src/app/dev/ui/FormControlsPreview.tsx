import { Checkbox } from "@/components/ui/Checkbox";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Radio } from "@/components/ui/Radio";
import { Select } from "@/components/ui/Select";

export function FormControlsPreview() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Field id="preview-input" label="기본 입력" description="텍스트를 입력할 수 있어요.">
        {(control) => <Input {...control} placeholder="내용을 입력해 주세요" />}
      </Field>
      <Field id="preview-error-input" label="오류 입력" error="입력한 내용을 확인해 주세요.">
        {(control) => <Input {...control} defaultValue="입력 예시" />}
      </Field>
      <Field id="preview-disabled-input" label="비활성 입력">
        {(control) => <Input {...control} defaultValue="수정할 수 없는 값" disabled />}
      </Field>
      <Field id="preview-select" label="기본 선택">
        {(control) => (
          <Select {...control} defaultValue="">
            <option value="" disabled>옵션을 선택해 주세요</option>
            <option value="first">첫 번째 옵션</option>
            <option value="second">두 번째 옵션</option>
          </Select>
        )}
      </Field>
      <Field id="preview-compact-select" label="컴팩트 선택">
        {(control) => (
          <Select {...control} size="compact" defaultValue="first" className="max-w-48">
            <option value="first">첫 번째 옵션</option>
            <option value="second">두 번째 옵션</option>
          </Select>
        )}
      </Field>
      <Field id="preview-disabled-select" label="비활성 선택">
        {(control) => (
          <Select {...control} defaultValue="first" disabled>
            <option value="first">첫 번째 옵션</option>
          </Select>
        )}
      </Field>
      <fieldset className="m-0 flex min-w-0 flex-col items-start gap-3 border-0 p-0">
        <legend className="mb-3 p-0 text-wedid-label-14">Checkbox</legend>
        <Checkbox label="선택 가능" />
        <Checkbox label="기본 선택됨" defaultChecked />
        <Checkbox label="선택 비활성" disabled />
      </fieldset>
      <fieldset className="m-0 flex min-w-0 flex-wrap items-start gap-2 border-0 p-0">
        <legend className="mb-3 p-0 text-wedid-label-14">Radio</legend>
        <Radio name="preview-radio" value="first" label="옵션 1" defaultChecked />
        <Radio name="preview-radio" value="second" label="옵션 2" />
        <Radio name="preview-radio" value="disabled" label="옵션 비활성" disabled />
      </fieldset>
    </div>
  );
}

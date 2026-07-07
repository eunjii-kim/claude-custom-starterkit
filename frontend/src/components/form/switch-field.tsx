"use client";

import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

type SwitchFieldProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  description?: string;
};

export function SwitchField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  description,
}: SwitchFieldProps<TFieldValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={!!fieldState.error}
        >
          <FieldLabel htmlFor={name} className="font-normal">
            {label}
          </FieldLabel>
          <Switch
            id={name}
            checked={!!field.value}
            onCheckedChange={field.onChange}
            aria-invalid={!!fieldState.error}
          />
          {description && <FieldDescription>{description}</FieldDescription>}
          <FieldError errors={fieldState.error ? [fieldState.error] : undefined} />
        </Field>
      )}
    />
  );
}

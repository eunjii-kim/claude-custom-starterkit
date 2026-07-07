"use client";

import { ChevronsUpDownIcon } from "lucide-react";
import { useState } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { SelectFieldOption } from "@/components/form/select-field";

type ComboboxFieldProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  placeholder?: string;
  emptyText?: string;
  options: SelectFieldOption[];
};

/** 검색 가능한 단일 선택 콤보박스 (Popover + Command 조합) */
export function ComboboxField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  description,
  placeholder = "선택하세요",
  emptyText = "결과가 없습니다",
  options,
}: ComboboxFieldProps<TFieldValues>) {
  const [open, setOpen] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const selected = options.find((option) => option.value === field.value);

        return (
          <Field data-invalid={!!fieldState.error}>
            {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  <Button
                    id={name}
                    variant="outline"
                    aria-invalid={!!fieldState.error}
                    className="justify-between font-normal"
                  >
                    <span className={cn(!selected && "text-muted-foreground")}>
                      {selected ? selected.label : placeholder}
                    </span>
                    <ChevronsUpDownIcon className="opacity-50" />
                  </Button>
                }
              />
              <PopoverContent className="w-[--anchor-width] p-0" align="start">
                <Command>
                  <CommandInput placeholder={placeholder} />
                  <CommandList>
                    <CommandEmpty>{emptyText}</CommandEmpty>
                    <CommandGroup>
                      {options.map((option) => (
                        <CommandItem
                          key={option.value}
                          value={option.label}
                          data-checked={option.value === field.value}
                          onSelect={() => {
                            field.onChange(option.value);
                            setOpen(false);
                          }}
                        >
                          {option.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {description && <FieldDescription>{description}</FieldDescription>}
            <FieldError errors={fieldState.error ? [fieldState.error] : undefined} />
          </Field>
        );
      }}
    />
  );
}

"use client";

import type { AutocompleteFieldProps } from "@/types/ui";

import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";

import { normalizeString } from "@/utils/helpers";

/**
 * Searchable autocomplete styled to match the onboarding underline aesthetic.
 * Replaces DropdownField in onboarding screens.
 */
const AutocompleteField = ({
  placeholder,
  options,
  selectedValue,
  onSelectionChange,
  isDisabled = false,
  label,
}: AutocompleteFieldProps) => {
  const customFilter = (text: string, inputValue: string): boolean => {
    return normalizeString(text).includes(normalizeString(inputValue));
  };

  return (
    <Autocomplete
      aria-label={label}
      classNames={{
        base: "w-full",
        listboxWrapper: "max-h-[280px]",
        selectorButton: "text-slate-400 dark:text-[#7c7392]",
        clearButton: "text-slate-400 dark:text-[#7c7392]",
        popoverContent:
          "bg-white dark:bg-[#1a1728] border border-slate-200 dark:border-white/10 rounded-xl shadow-lg",
      }}
      defaultFilter={customFilter}
      inputProps={{
        classNames: {
          base: "w-full",
          mainWrapper: "w-full",
          inputWrapper:
            "!bg-transparent shadow-none border-0 border-b border-slate-300 dark:border-[#5d516e] rounded-none px-0 data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent group-data-[focus=true]:border-[#9d31bd] dark:group-data-[focus=true]:border-[#d98cff] h-10 min-h-10 text-sm md:text-base",
          input:
            "text-lg text-slate-950 dark:text-[#f5f2ff] placeholder:text-slate-400 dark:placeholder:text-[#7c7392] px-0 text-sm md:text-base",
          label: "hidden",
          innerWrapper: "px-0",
        },
      }}
      isDisabled={isDisabled}
      placeholder={placeholder}
      selectedKey={selectedValue || null}
      variant="flat"
      onClear={() => onSelectionChange("")}
      onSelectionChange={(key) => {
        if (key != null) {
          onSelectionChange(String(key));
        }
      }}
    >
      {options.map((opt) => (
        <AutocompleteItem
          key={opt.value}
          classNames={{ title: "text-sm md:text-base" }}
          textValue={opt.label}
        >
          {opt.label}
        </AutocompleteItem>
      ))}
    </Autocomplete>
  );
};

export default AutocompleteField;

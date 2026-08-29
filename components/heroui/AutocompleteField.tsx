"use client";

import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { normalizeString } from "@/utils/helpers";

export type AutocompleteOption = {
  value: string;
  label: string;
};

type AutocompleteFieldProps = {
  /** Placeholder shown inside the input when nothing is selected. */
  placeholder: string;
  options: AutocompleteOption[];
  selectedValue: string;
  onSelectionChange: (value: string) => void;
  isDisabled?: boolean;
  /** aria-label for accessibility */
  label: string;
};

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
      defaultFilter={customFilter}
      classNames={{
        base: "w-full",
        listboxWrapper: "max-h-[280px]",
        selectorButton: "text-slate-400 dark:text-[#7c7392]",
        clearButton: "text-slate-400 dark:text-[#7c7392]",
        popoverContent:
          "bg-white dark:bg-[#1a1728] border border-slate-200 dark:border-white/10 rounded-xl shadow-lg",
      }}
      inputProps={{
        classNames: {
          base: "w-full",
          mainWrapper: "w-full",
          inputWrapper:
            "!bg-transparent shadow-none border-0 border-b border-slate-300 dark:border-[#5d516e] rounded-none px-0 data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent group-data-[focus=true]:border-[#9d31bd] dark:group-data-[focus=true]:border-[#d98cff] h-10 min-h-10",
          input:
            "text-lg text-slate-950 dark:text-[#f5f2ff] placeholder:text-slate-400 dark:placeholder:text-[#7c7392] px-0",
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
          textValue={opt.label}
          classNames={{ title: "text-sm md:text-base" }}
        >
          {opt.label}
        </AutocompleteItem>
      ))}
    </Autocomplete>
  );
};

export default AutocompleteField;

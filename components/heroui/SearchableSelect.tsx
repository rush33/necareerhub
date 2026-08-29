"use client";

import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import Link from "next/link";
import { normalizeString } from "@/utils/helpers";

import { SearchableSelectProps } from "@/types/inputfields";

export default function SearchableSelect({
  label,
  placeholder,
  options,
  helperText,
  helperLinkText,
  helperLinkHref,
  isRequired,
  selectedKey,
  onSelectionChange,
}: SearchableSelectProps) {
  const customFilter = (text: string, inputValue: string): boolean => {
    return normalizeString(text).includes(normalizeString(inputValue));
  };

  return (
    <div className="space-y-1">
      <Autocomplete
        isRequired={isRequired}
        label={label}
        placeholder={placeholder}
        selectedKey={selectedKey ?? null}
        variant="flat"
        defaultFilter={customFilter}
        onClear={() => {
          onSelectionChange(null);
        }}
        onSelectionChange={(key) => {
          if (key) {
            onSelectionChange(String(key));
          }
        }}
      >
        {options.map((option) => (
          <AutocompleteItem
            key={option.key}
            textValue={option.label}
            classNames={{
              title: "text-base md:text-lg",
            }}
          >
            {option.label}
          </AutocompleteItem>
        ))}
      </Autocomplete>

      {helperText && helperLinkText && helperLinkHref && (
        <p className="text-xs text-default-500">
          {helperText}{" "}
          <Link className="text-primary hover:underline" href={helperLinkHref}>
            {helperLinkText}
          </Link>
        </p>
      )}
    </div>
  );
}

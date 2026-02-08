"use client";

import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import Link from "next/link";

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
  return (
    <div className="space-y-1">
      <Autocomplete
        isRequired={isRequired}
        label={label}
        placeholder={placeholder}
        selectedKey={selectedKey ?? null}
        variant="flat"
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
          <AutocompleteItem key={option.key}>{option.label}</AutocompleteItem>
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

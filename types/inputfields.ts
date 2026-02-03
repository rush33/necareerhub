export type keyValueOptions = {
  label: string;
  value: string;
}[];

export type DropdownFieldTypes = {
  title: string;
  selectedLabel: string;
  selectedState: string;
  options: keyValueOptions;
  onSelect: (key: string) => void;
  isDisabled: boolean;
};

export type CheckboxFieldProps = {
  label: string;
  handleChange: (values: string[]) => void;
  options: keyValueOptions;
  values: string[];
  isDisabled: boolean;
};

export type SelectOption = {
  key: string;
  label: string;
};

export type SearchableSelectProps = {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  helperText?: string;
  helperLinkText?: string;
  helperLinkHref?: string;
  isRequired?: boolean;
};

export type JobSectionType = {
  title: string;
  hint?: string;
};

export type LabelValueOptions = {
  label: string;
  value: string;
}[];

export type DropdownFieldTypes = {
  title: string;
  selectedLabel: string;
  selectedState: string;
  options: LabelValueOptions;
  onSelectionChange: (key: string) => void;
  isDisabled: boolean;
  buttonClassName?: string;
};

export type CheckboxFieldProps = {
  label: string;
  handleChange: (values: string[]) => void;
  options: LabelValueOptions;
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
  selectedKey: string | null;
  onSelectionChange: (key: string | null) => void;
};

export type JobSectionType = {
  title: string;
  hint?: string;
};

export interface QualificationOption {
  label: string;
  value: string;
  rank: number;
}

export type keyValueOptions = {
  label: string;
  value: string;
}[];

export type DropdownFieldTypes = {
  selectedLabel: string;
  selectedState: string;
  options: keyValueOptions;
  onSelect: (key: string) => void;
};

export type CheckboxFieldProps = {
  label: string;
  handleChange: (values: string[]) => void;
  options: keyValueOptions;
  values: string[];
};

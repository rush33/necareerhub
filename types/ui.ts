import type { ThemeProviderProps } from "next-themes";

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

export type AutocompleteOption = {
  value: string;
  label: string;
};

export type AutocompleteFieldProps = {
  placeholder: string;
  options: AutocompleteOption[];
  selectedValue: string;
  onSelectionChange: (value: string) => void;
  isDisabled?: boolean;
  label: string;
};

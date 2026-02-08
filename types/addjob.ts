export type JobDetailsSectionProps = {
  departmentOptions: DepartmentSelect;
};

export type DepartmentSelect = {
  key: string;
  label: string;
}[];

export type ApplyUrlEntry = {
  id: string;
  label: string;
  url: string;
};

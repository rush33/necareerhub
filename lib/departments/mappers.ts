import {
  DepartmentCardProps,
  SelectDepartmentOption,
} from "@/types/department";

export function mapToDepartmentCard(department: DepartmentCardProps) {
  return {
    id: department.id,
    name: department.name,
    image_url: department.image_url,
  };
}

export function mapToSelectDepartment(department: SelectDepartmentOption) {
  return {
    key: department.id,
    label: department.name,
  };
}

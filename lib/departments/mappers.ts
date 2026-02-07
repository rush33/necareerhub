import { DepartmentCardProps } from "@/types/department";

export function mapToDepartmentCard(dept: any): DepartmentCardProps {
  return {
    name: dept.name,
    image_url: dept.image_url,
  };
}

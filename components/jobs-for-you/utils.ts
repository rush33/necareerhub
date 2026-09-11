export function formatSalary(
  salaryMin?: number | null,
  salaryMax?: number | null,
) {
  if (salaryMin != null && salaryMax != null) {
    return `₹${salaryMin.toLocaleString(
      "en-IN",
    )} - ₹${salaryMax.toLocaleString("en-IN")}`;
  }

  if (salaryMin != null) {
    return `₹${salaryMin.toLocaleString("en-IN")}`;
  }

  return "Salary not disclosed";
}

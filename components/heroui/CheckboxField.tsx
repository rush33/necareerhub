import { Checkbox, CheckboxGroup } from "@heroui/checkbox";

import { CheckboxFieldProps } from "@/types/inputfields";

const CheckboxField = ({
  label,
  values,
  handleChange,
  options,
}: CheckboxFieldProps) => {
  return (
    <CheckboxGroup
      classNames={{
        label: "text-small font-bold text-default-600 mb-2",
      }}
      color="primary"
      label={label}
      value={values}
      onChange={handleChange}
    >
      {options.map((category) => (
        <Checkbox key={category.value} value={category.value}>
          {category.label}
        </Checkbox>
      ))}
    </CheckboxGroup>
  );
};

export default CheckboxField;

import { Checkbox, CheckboxGroup } from "@heroui/checkbox";

import { CheckboxFieldProps } from "@/types/inputfields";

const CheckboxField = ({
  label,
  values,
  handleChange,
  options,
  isDisabled,
}: CheckboxFieldProps) => {
  return (
    <CheckboxGroup
      classNames={{
        label: "text-small font-bold text-default-600 mb-2",
      }}
      color="primary"
      isDisabled={isDisabled}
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

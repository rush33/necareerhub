import { Checkbox, CheckboxGroup } from "@heroui/checkbox";

export type CheckboxFieldProps = {
  label: string;
  handleChange: (values: string[]) => void;
  options: {
    label: string;
    value: string;
  }[];
  values: string[];
};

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

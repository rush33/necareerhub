"use client";
import { useMemo, useState } from "react";
import { Checkbox, CheckboxGroup } from "@heroui/checkbox";

import { CheckboxFieldProps } from "@/types/inputfields";

const MAX_VISIBLE = 5;

const CheckboxField = ({
  label,
  values,
  handleChange,
  options,
  isDisabled,
}: CheckboxFieldProps) => {
  const [expanded, setExpanded] = useState(false);

  // options to display
  const visibleOptions = useMemo(() => {
    if (expanded) return options;

    const first = options.slice(0, MAX_VISIBLE);

    // ensure selected options are visible even if beyond first 5
    const selectedOutside = options.filter(
      (opt) =>
        values.includes(opt.value) && !first.some((f) => f.value === opt.value),
    );

    return [...first, ...selectedOutside];
  }, [expanded, options, values]);

  const showToggle = options.length > MAX_VISIBLE;

  return (
    <div className="space-y-2">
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
        {visibleOptions.map((category) => (
          <Checkbox
            key={category.value}
            // classNames={{
            //   label: "text-sm md:text-base",
            // }}
            value={category.value}
          >
            {category.label}
          </Checkbox>
        ))}
      </CheckboxGroup>

      {showToggle && (
        <button
          className="text-sm text-primary hover:underline font-medium"
          type="button"
          onClick={() => setExpanded((p) => !p)}
        >
          {expanded ? "Show fewer" : "View all categories"}
        </button>
      )}
    </div>
  );
};

export default CheckboxField;

import { Button } from "@heroui/button";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";

import { DropdownFieldTypes } from "@/types/inputfields";

const DropdownField = ({
  title,
  selectedLabel,
  selectedState,
  options,
  onSelectionChange,
  isDisabled,
  buttonClassName,
}: DropdownFieldTypes) => {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button
          className={`w-full justify-between ${buttonClassName}`}
          isDisabled={isDisabled}
          variant="bordered"
        >
          {selectedLabel}
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        aria-label={title}
        className="max-h-[280px] overflow-y-auto"
        disabledKeys={isDisabled ? options.map((o) => o.value) : []}
        selectedKeys={[selectedState]}
        selectionMode="single"
        onAction={(key) => onSelectionChange(String(key))}
      >
        {options.map((state) => (
          <DropdownItem
            key={state.value}
            classNames={{
              title: "text-sm md:text-base",
            }}
          >
            {state.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default DropdownField;

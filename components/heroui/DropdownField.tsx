import { Button } from "@heroui/button";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";

import { DropdownFieldTypes } from "@/types/inputfields";

const DropdownField = ({
  selectedLabel,
  selectedState,
  options,
  onSelect,
}: DropdownFieldTypes) => {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button className="w-full justify-between" variant="bordered">
          {selectedLabel}
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        aria-label="Select state"
        selectedKeys={[selectedState]}
        selectionMode="single"
        onAction={(key) => onSelect(String(key))}
      >
        {options.map((state) => (
          <DropdownItem key={state.value}>{state.label}</DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default DropdownField;

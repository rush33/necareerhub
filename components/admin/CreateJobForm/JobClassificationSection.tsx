import { Tooltip } from "@heroui/tooltip";

import DropdownField from "@/components/heroui/DropdownField";

interface ClassificationOption {
  label: string;
  value: string;
}

interface JobClassificationSectionProps {
  stateOptions: ClassificationOption[];
  selectedState: string;
  onStateSelect: (value: string) => void;
  categoryOptions: ClassificationOption[];
  selectedCategory: string;
  onCategorySelect: (value: string) => void;
  postTypeOptions: ClassificationOption[];
  selectedPostType: string;
  onPostTypeSelect: (value: string) => void;
  qualificationOptions: ClassificationOption[];
  selectedQualification: string;
  onQualificationSelect: (value: string) => void;
}

export default function JobClassificationSection({
  stateOptions,
  selectedState,
  onStateSelect,
  categoryOptions,
  selectedCategory,
  onCategorySelect,
  postTypeOptions,
  selectedPostType,
  onPostTypeSelect,
  qualificationOptions,
  selectedQualification,
  onQualificationSelect,
}: JobClassificationSectionProps) {
  const getSelectedLabel = (
    options: ClassificationOption[],
    selectedValue: string,
    placeholder: string,
  ) => {
    return selectedValue
      ? options.find((o) => o.value === selectedValue)?.label || placeholder
      : placeholder;
  };

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <h2 className="text-xl font-semibold">Job Classification</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-y-2">
          <label
            className="text-sm font-medium text-foreground"
            htmlFor="state-select"
          >
            State *
          </label>
          <DropdownField
            isDisabled={false}
            options={stateOptions}
            selectedLabel={getSelectedLabel(
              stateOptions,
              selectedState,
              "Select State",
            )}
            selectedState={selectedState}
            title="State"
            onSelect={onStateSelect}
          />
        </div>

        <div className="flex flex-col gap-y-2">
          <label
            className="text-sm font-medium text-foreground"
            htmlFor="category-select"
          >
            Sub-category *
          </label>
          <DropdownField
            isDisabled={false}
            options={categoryOptions}
            selectedLabel={getSelectedLabel(
              categoryOptions,
              selectedCategory,
              "Select Sub-category",
            )}
            selectedState={selectedCategory}
            title="Sub-category"
            onSelect={onCategorySelect}
          />
        </div>

        <div className="flex flex-col gap-y-2">
          <label
            className="text-sm font-medium text-foreground"
            htmlFor="post-type-select"
          >
            Post Type *
          </label>
          <DropdownField
            isDisabled={false}
            options={postTypeOptions}
            selectedLabel={getSelectedLabel(
              postTypeOptions,
              selectedPostType,
              "Select Post Type",
            )}
            selectedState={selectedPostType}
            title="Post Type"
            onSelect={onPostTypeSelect}
          />
        </div>

        <Tooltip
          color="default"
          content="Mention Post Name when there are multiple apply links, skip if only one"
        >
          <div className="flex flex-col gap-y-2">
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="qualification-select"
            >
              Minimum Qualification *
            </label>
            <DropdownField
              isDisabled={false}
              options={qualificationOptions}
              selectedLabel={getSelectedLabel(
                qualificationOptions,
                selectedQualification,
                "Select Qualification",
              )}
              selectedState={selectedQualification}
              title="Minimum Qualification"
              onSelect={onQualificationSelect}
            />
          </div>
        </Tooltip>
      </div>
    </div>
  );
}

/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { Tooltip } from "@heroui/tooltip";
import { useState } from "react";

import DropdownField from "@/components/heroui/DropdownField";
import { STATE_OPTIONS } from "@/lib/constants/states";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { JOB_CATEGORIES } from "@/lib/constants/jobCategories";
import { POST_TYPE } from "@/lib/constants/postType";
import { LabelValueOptions } from "@/types/inputfields";
import { JobFormSectionProps } from "@/types/addjob";

export default function JobClassificationSection({
  fieldErrors,
  values,
}: JobFormSectionProps) {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedPost, setSelectedPost] = useState<string>("");
  const [selectedQualification, setSelectedQualification] =
    useState<string>("");

  const getSelectedLabel = (
    options: LabelValueOptions,
    selectedValue: string,
    placeholder: string,
  ) => {
    return selectedValue
      ? options.find((o) => o.value === selectedValue)?.label || placeholder
      : placeholder;
  };

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold">Job Classification</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-y-2">
          <span className="text-sm font-medium text-foreground">State *</span>
          <DropdownField
            isDisabled={false}
            options={STATE_OPTIONS}
            selectedLabel={getSelectedLabel(
              STATE_OPTIONS,
              selectedState,
              "Select State",
            )}
            selectedState={selectedState}
            title="State"
            onSelectionChange={setSelectedState}
          />
          <input name="state" type="hidden" value={selectedState ?? ""} />
          {fieldErrors?.state && (
            <p className="text-danger text-xs mt-1">{fieldErrors.state[0]}</p>
          )}
        </div>

        <div className="flex flex-col gap-y-2">
          <span className="text-sm font-medium text-foreground">
            Sub-category *
          </span>
          <DropdownField
            isDisabled={false}
            options={JOB_CATEGORIES}
            selectedLabel={getSelectedLabel(
              JOB_CATEGORIES,
              selectedCategory,
              "Select Sub-category",
            )}
            selectedState={selectedCategory}
            title="Sub-category"
            onSelectionChange={setSelectedCategory}
          />
          <input
            name="sub_category"
            type="hidden"
            value={selectedCategory ?? ""}
          />
          {fieldErrors?.sub_category && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.sub_category[0]}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-y-2">
          <span className="text-sm font-medium text-foreground">
            Post Type *
          </span>
          <DropdownField
            isDisabled={false}
            options={POST_TYPE}
            selectedLabel={getSelectedLabel(
              POST_TYPE,
              selectedPost,
              "Select Post Type",
            )}
            selectedState={selectedPost}
            title="Post Type"
            onSelectionChange={setSelectedPost}
          />
          <input name="category" type="hidden" value={selectedPost ?? ""} />
          {fieldErrors?.category && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.category[0]}
            </p>
          )}
        </div>

        <Tooltip
          color="default"
          content="Mention Post Name when there are multiple apply links, skip if only one"
        >
          <div className="flex flex-col gap-y-2">
            <span className="text-sm font-medium text-foreground">
              Minimum Qualification *
            </span>
            <DropdownField
              isDisabled={false}
              options={QUALIFICATIONS}
              selectedLabel={getSelectedLabel(
                QUALIFICATIONS,
                selectedQualification,
                "Select Qualification",
              )}
              selectedState={selectedQualification}
              title="Minimum Qualification"
              onSelectionChange={setSelectedQualification}
            />
            <input
              name="min_qualification"
              type="hidden"
              value={selectedQualification ?? ""}
            />
            {fieldErrors?.min_qualification && (
              <p className="text-danger text-xs mt-1">
                {fieldErrors.min_qualification[0]}
              </p>
            )}
          </div>
        </Tooltip>
      </div>
    </div>
  );
}

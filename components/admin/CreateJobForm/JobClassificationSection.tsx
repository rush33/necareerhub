"use client";
import { useState, useEffect } from "react";
import { LuFolderOpen } from "react-icons/lu";

import DropdownField from "@/components/heroui/DropdownField";
import { STATE_OPTIONS } from "@/lib/constants/states";
import { POST_TYPE } from "@/lib/constants/postType";
import { LabelValueOptions } from "@/types/inputfields";
import { JobFormSectionProps } from "@/types/addjob";

type JobClassificationSectionProps = JobFormSectionProps & {
  sectors: { id: number; name: string }[];
};

export default function JobClassificationSection({
  fieldErrors,
  values,
  sectors,
}: JobClassificationSectionProps) {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedPost, setSelectedPost] = useState<string>("");
  const [selectedSector, setSelectedSector] = useState<string>("");

  // Sync state if values dynamically change (e.g. from AI helper)
  useEffect(() => {
    if (values?.state) setSelectedState(values.state);
    if (values?.category) setSelectedPost(values.category);
    if (values?.sector_id) setSelectedSector(String(values.sector_id));
  }, [values]);

  const getSelectedLabel = (
    options: LabelValueOptions,
    selectedValue: string,
    placeholder: string,
  ) => {
    return selectedValue
      ? options.find((o) => o.value === selectedValue)?.label || placeholder
      : placeholder;
  };

  const sectorOptions: LabelValueOptions = sectors.map((s) => ({
    label: s.name,
    value: String(s.id),
  }));

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <LuFolderOpen className="text-purple-500" size={24} />
        Job Classification
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* State Selection */}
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

        {/* Post Type Selection */}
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

        {/* Sector Selection (Database Master List) */}
        <div className="flex flex-col gap-y-2">
          <span className="text-sm font-medium text-foreground">Sector *</span>
          <DropdownField
            isDisabled={false}
            options={sectorOptions}
            selectedLabel={getSelectedLabel(
              sectorOptions,
              selectedSector,
              "Select Sector",
            )}
            selectedState={selectedSector}
            title="Sector"
            onSelectionChange={setSelectedSector}
          />
          <input name="sector_id" type="hidden" value={selectedSector ?? ""} />
          {fieldErrors?.sector_id && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.sector_id[0]}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

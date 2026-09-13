"use client";

import { useState, useEffect } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { LuMegaphone } from "react-icons/lu";

import { ApplyUrlEntry, JobFormSectionProps } from "@/types/addjob";

export default function AdvertisementUrlsSection({
  fieldErrors,
  values,
}: JobFormSectionProps) {
  const [entries, setEntries] = useState<ApplyUrlEntry[]>([
    { id: crypto.randomUUID(), label: "", url: "" },
  ]);

  useEffect(() => {
    if (values?.advertisement_url) {
      try {
        const parsed = Array.isArray(values.advertisement_url)
          ? values.advertisement_url
          : typeof values.advertisement_url === "string"
            ? JSON.parse(values.advertisement_url)
            : null;

        if (Array.isArray(parsed) && parsed.length > 0) {
          const mapped = parsed.map((item: any) => ({
            id: item.id || crypto.randomUUID(),
            label: item.label || "",
            url: item.url || "",
          }));

          setEntries(mapped);
        }
      } catch (e) {
        console.error("Error parsing advertisement URLs:", e);
      }
    }
  }, [values?.advertisement_url]);

  const handleAddEntry = () => {
    setEntries((prev) => [
      ...prev,
      { id: crypto.randomUUID(), label: "", url: "" },
    ]);
  };

  const handleRemoveEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleEntryChange = (
    id: string,
    field: "label" | "url",
    value: string,
  ) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    );
  };

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <LuMegaphone className="text-purple-500" size={24} />
        Advertisement Links
      </h2>

      <input
        name="noticeLinks"
        type="hidden"
        value={JSON.stringify(
          entries
            .filter((e) => e.url.trim() !== "")
            .map(({ label, url }) => ({
              label: label.trim() || "View Notice",
              url: url.trim(),
            })),
        )}
      />
      {fieldErrors?.noticeLinks && (
        <p className="text-danger text-xs mt-1">{fieldErrors.noticeLinks[0]}</p>
      )}

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex gap-3 items-end p-4 rounded-lg border border-divider bg-background"
          >
            <div className="flex-1">
              <Tooltip content="Skip label if only one link">
                <Input
                  label="Button Label"
                  placeholder="Notice – Constable (AB/UB)"
                  value={entry.label}
                  onChange={(e) =>
                    handleEntryChange(entry.id, "label", e.target.value)
                  }
                />
              </Tooltip>
            </div>

            <div className="flex-1">
              <Input
                isRequired
                label="Link"
                placeholder="https://..."
                type="text"
                value={entry.url}
                onChange={(e) =>
                  handleEntryChange(entry.id, "url", e.target.value)
                }
              />
            </div>

            <Button
              isIconOnly
              color="danger"
              size="sm"
              variant="light"
              onPress={() => handleRemoveEntry(entry.id)}
            >
              <XMarkIcon className="h-6 w-6" />
            </Button>
          </div>
        ))}
      </div>

      <Button
        className="w-full"
        color="primary"
        variant="flat"
        onPress={handleAddEntry}
      >
        + Add More
      </Button>
    </div>
  );
}

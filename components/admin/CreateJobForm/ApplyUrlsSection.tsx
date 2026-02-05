import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { XMarkIcon } from "@heroicons/react/24/outline";
interface ApplyUrlEntry {
  id: string;
  label: string;
  url: string;
}

interface ApplyUrlsSectionProps {
  entries: ApplyUrlEntry[];
  onEntriesChange: (entries: ApplyUrlEntry[]) => void;
}

export default function ApplyUrlsSection({
  entries,
  onEntriesChange,
}: ApplyUrlsSectionProps) {
  const handleAddEntry = () => {
    const newEntry: ApplyUrlEntry = {
      id: Date.now().toString(),
      label: "",
      url: "",
    };

    onEntriesChange([...entries, newEntry]);
  };

  const handleRemoveEntry = (id: string) => {
    onEntriesChange(entries.filter((entry) => entry.id !== id));
  };

  const handleEntryChange = (
    id: string,
    field: "label" | "url",
    value: string,
  ) => {
    const updatedEntries = entries.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry,
    );

    onEntriesChange(updatedEntries);
  };

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <h2 className="text-xl font-semibold">Apply Links</h2>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex gap-3 items-end p-4 rounded-lg border border-divider bg-background"
          >
            <div className="flex-1">
              <Tooltip
                color="default"
                content="Mention Post Name when there are multiple apply links, skip if only one"
              >
                <Input
                  isRequired
                  label="Apply Button Label"
                  placeholder="e.g: Apply Now (Post Name)"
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
                label="Apply URL"
                placeholder="https://..."
                type="url"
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
        onClick={handleAddEntry}
      >
        + Add More
      </Button>
    </div>
  );
}

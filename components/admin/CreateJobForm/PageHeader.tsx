import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";

export default function PageHeader() {
  return (
    <div className="flex items-start justify-between">
      <div>
        <Button size="sm" variant="light">
          ← Back
        </Button>

        <div className="flex items-center gap-x-2">
          <h1 className="mt-2 text-3xl font-bold">Create Job</h1>
          <Chip color="warning" size="sm" variant="flat">
            Draft
          </Chip>
        </div>
      </div>
    </div>
  );
}

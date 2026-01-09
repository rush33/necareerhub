import { Avatar } from "@heroui/avatar";
import { Chip } from "@heroui/chip";
import { jobPoints } from "./primitives";

export default function JobHeader() {
  return (
    <div className="border border-default-200 rounded-xl p-4 bg-content1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Junior Engineer (Civil)</h1>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <p className="text-default-600 mt-1">Airports Authority of India</p>
            <Chip size="sm" variant="flat">
              PSU
            </Chip>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="text-sm text-danger-600 font-medium">
              Last Date: 25 Jan 2026
            </span>
            <span className="text-sm text-default-600">
              • Posted 2 days ago
            </span>
          </div>
        </div>

        <Avatar
          src="/AAI.png"
          alt="AAI"
          radius="sm"
          className="w-16 h-16"
          classNames={{
            base: "bg-content2",
            img: "object-fill",
          }}
        />
      </div>

      <p className="mt-4">
        The Airports Authority of India invites applications for the post of
        Junior Engineer (Civil). The selected candidates will be responsible for
        civil maintenance and infrastructure development.
      </p>
    </div>
  );
}

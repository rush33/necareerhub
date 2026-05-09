import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";

const jobs = [
  {
    title: "Senior Product Designer",
    department: "Design",
    status: "Active",
    date: "Oct 24, 2023",
  },
  {
    title: "Backend Engineer (Go)",
    department: "Engineering",
    status: "Closed",
    date: "Oct 20, 2023",
  },
  {
    title: "Marketing Manager",
    department: "Marketing",
    status: "Draft",
    date: "Oct 18, 2023",
  },
];

export default function JobList() {
  return (
    <div className="rounded-xl border border-neutral-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[520px]">
          <thead className="bg-neutral-900 text-neutral-400">
            <tr>
              <th className="text-left px-4 py-3">Job Title</th>
              <th className="text-left px-4 py-3">Department</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Date Posted</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, i) => (
              <tr
                key={i}
                className="border-t border-neutral-800 hover:bg-neutral-900"
              >
                <td className="px-4 py-3">{job.title}</td>
                <td className="px-4 py-3">
                  <span className="rounded-md bg-neutral-800 px-2 py-1 text-xs">
                    {job.department}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      job.status === "Active"
                        ? "bg-green-500/10 text-green-400"
                        : job.status === "Closed"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-neutral-400">{job.date}</td>
                <td className="px-4 py-3 text-right">
                  <EllipsisVerticalIcon className="h-5 w-5 text-neutral-400 cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

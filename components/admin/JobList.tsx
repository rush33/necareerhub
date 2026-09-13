"use client";

import { useState, useMemo } from "react";
import {
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  ArrowTopRightOnSquareIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  BriefcaseIcon,
  PencilIcon,
} from "@heroicons/react/24/outline";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Switch } from "@heroui/switch";
import { Input } from "@heroui/input";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { addToast } from "@heroui/toast";

import { JobCardProps } from "@/types/job";
import { LogoAvatar } from "@/components/heroui/LogoAvatar";
import { JobChip } from "@/components/heroui/JobChip";
import { getLabelFromValue, formatDate } from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";
import {
  toggleJobActiveStatus,
  deleteJobPosting,
} from "@/app/admin/jobs/actions";

interface JobListProps {
  initialJobs: JobCardProps[];
}

export default function JobList({ initialJobs }: JobListProps) {
  const [jobsList, setJobsList] = useState<JobCardProps[]>(initialJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Deletion Modal state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<JobCardProps | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Compute stats on the current jobsList state
  const { totalCount, activeCount, inactiveCount } = useMemo(() => {
    return {
      totalCount: jobsList.length,
      activeCount: jobsList.filter((j) => j.isActive).length,
      inactiveCount: jobsList.filter((j) => !j.isActive).length,
    };
  }, [jobsList]);

  // Filter jobs based on search query
  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    if (!q) return jobsList;

    return jobsList.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.departmentName.toLowerCase().includes(q) ||
        job.state.toLowerCase().includes(q),
    );
  }, [jobsList, searchQuery]);

  // Toggle active status
  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;

    setUpdatingId(id);

    // Optimistic update
    setJobsList((prev) =>
      prev.map((j) => (j.id === id ? { ...j, isActive: newStatus } : j)),
    );

    try {
      await toggleJobActiveStatus(id, newStatus);
      addToast({
        title: "Status Updated",
        description: `Job posting is now ${newStatus ? "active" : "inactive"}.`,
        color: "success",
      });
    } catch (error: any) {
      // Revert state on failure
      setJobsList((prev) =>
        prev.map((j) => (j.id === id ? { ...j, isActive: currentStatus } : j)),
      );
      addToast({
        title: "Error",
        description: error.message || "Failed to update job status.",
        color: "danger",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  // Open Deletion confirmation Modal
  const openDeleteConfirm = (job: JobCardProps) => {
    setJobToDelete(job);
    setIsDeleteOpen(true);
  };

  // Execute Deletion
  const handleDeleteConfirm = async () => {
    if (!jobToDelete) return;

    const targetId = jobToDelete.id;

    setIsDeleting(true);

    // Save current jobs in case of failure rollback
    const originalJobs = [...jobsList];

    // Optimistic delete
    setJobsList((prev) => prev.filter((j) => j.id !== targetId));
    setIsDeleteOpen(false);

    try {
      await deleteJobPosting(targetId);
      addToast({
        title: "Job Deleted",
        description: `"${jobToDelete.title}" was successfully deleted.`,
        color: "success",
      });
    } catch (error: any) {
      // Rollback
      setJobsList(originalJobs);
      addToast({
        title: "Error",
        description: error.message || "Failed to delete job posting.",
        color: "danger",
      });
    } finally {
      setIsDeleting(false);
      setJobToDelete(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* ── Stats Dashboard ─────────────────────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <Card className="border border-divider bg-neutral-900/20 backdrop-blur-md shadow-sm">
          <CardBody className="flex flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <BriefcaseIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-default-400 font-medium uppercase tracking-wider">
                Total Postings
              </p>
              <h3 className="text-2xl font-bold tracking-tight mt-1">
                {totalCount}
              </h3>
            </div>
          </CardBody>
        </Card>

        <Card className="border border-divider bg-neutral-900/20 backdrop-blur-md shadow-sm">
          <CardBody className="flex flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-success/10 p-3 text-success">
              <span className="text-lg font-bold">✓</span>
            </div>
            <div>
              <p className="text-xs text-default-400 font-medium uppercase tracking-wider">
                Active Jobs
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-success mt-1">
                {activeCount}
              </h3>
            </div>
          </CardBody>
        </Card>

        <Card className="border border-divider bg-neutral-900/20 backdrop-blur-md shadow-sm">
          <CardBody className="flex flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-danger/10 p-3 text-danger">
              <span className="text-lg font-bold">✗</span>
            </div>
            <div>
              <p className="text-xs text-default-400 font-medium uppercase tracking-wider">
                Inactive / Closed
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-danger mt-1">
                {inactiveCount}
              </h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* ── Search Bar ──────────────────────────────────────────────────────── */}
      <div className="max-w-md">
        <Input
          isClearable
          className="w-full"
          placeholder="Search by title, department, or state..."
          startContent={
            <MagnifyingGlassIcon className="h-4 w-4 text-default-400 shrink-0" />
          }
          value={searchQuery}
          onClear={() => setSearchQuery("")}
          onValueChange={setSearchQuery}
        />
      </div>

      {/* ── Job Cards Grid ──────────────────────────────────────────────────── */}
      {filteredJobs.length === 0 ? (
        <Card className="border border-divider bg-neutral-900/10 p-12 text-center">
          <CardBody className="flex flex-col items-center justify-center gap-3">
            <BriefcaseIcon className="h-12 w-12 text-default-300" />
            <p className="text-lg font-semibold text-default-600">
              No jobs found
            </p>
            <p className="text-sm text-default-400">
              {searchQuery
                ? "Try refining your search query."
                : "Click Add Job Posting to get started."}
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredJobs.map((job) => {
            const categoryLabel = getLabelFromValue(POST_TYPE, job.category);
            const formattedLastDate = formatDate(job.lastDate);
            const formattedCreatedDate = formatDate(job.createdAt);

            return (
              <Card
                key={job.id}
                className="border border-divider bg-background hover:border-primary/50 transition-all duration-300 flex flex-col group relative h-full hover:-translate-y-1 shadow-sm"
              >
                <CardBody className="p-5 flex flex-col flex-1 gap-4 justify-between">
                  {/* Top: Dept + Category */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <LogoAvatar
                        alt={job.departmentName}
                        size="md"
                        src={job.departmentLogo}
                      />
                      <div className="min-w-0">
                        <p className="text-xs text-default-400 font-medium truncate">
                          {job.departmentName}
                        </p>
                        <p className="text-[10px] text-default-500 font-mono mt-0.5 truncate">
                          ID: {job.id.substring(0, 8)}...
                        </p>
                      </div>
                    </div>
                    {categoryLabel && (
                      <JobChip
                        className="shrink-0"
                        label={categoryLabel}
                        type="category"
                      />
                    )}
                  </div>

                  {/* Middle: Title */}
                  <div className="flex-1 mt-2">
                    <h4 className="text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {job.title}
                    </h4>
                  </div>

                  {/* Details Block */}
                  <div className="space-y-2.5 my-3 text-xs text-default-500">
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="h-4 w-4 text-default-400 shrink-0" />
                      <span className="capitalize">{job.state}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ClockIcon className="h-4 w-4 text-default-400 shrink-0" />
                      <span>Posted: {formattedCreatedDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4 text-default-400 shrink-0" />
                      <span className="font-semibold text-danger-500">
                        Last Date: {formattedLastDate}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-divider my-1" />

                  {/* Bottom Actions */}
                  <div className="flex items-center justify-between mt-1">
                    {/* Toggle */}
                    <div className="flex items-center">
                      <Switch
                        color="success"
                        isDisabled={updatingId === job.id}
                        isSelected={job.isActive}
                        size="sm"
                        onValueChange={() =>
                          handleToggleActive(job.id, job.isActive)
                        }
                      >
                        <span className="text-[11px] font-semibold text-default-600">
                          {job.isActive ? "Active" : "Inactive"}
                        </span>
                      </Switch>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <Button
                        isIconOnly
                        as="a"
                        href={`/job/${job.slug}`}
                        size="sm"
                        target="_blank"
                        title="View Public Post"
                        variant="light"
                      >
                        <ArrowTopRightOnSquareIcon className="h-4 w-4 text-default-500" />
                      </Button>
                      <Button
                        isIconOnly
                        as="a"
                        href={`/admin/jobs/edit/${job.id}`}
                        size="sm"
                        title="Edit Job"
                        variant="light"
                      >
                        <PencilIcon className="h-4 w-4 text-default-500" />
                      </Button>
                      <Button
                        isIconOnly
                        color="danger"
                        size="sm"
                        title="Delete Job"
                        variant="light"
                        onPress={() => openDeleteConfirm(job)}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Deletion Confirmation Modal ─────────────────────────────────────── */}
      <Modal
        backdrop="blur"
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Confirm Deletion
              </ModalHeader>
              <ModalBody>
                <p className="text-sm text-default-500">
                  Are you sure you want to permanently delete the job posting{" "}
                  <strong className="text-foreground">
                    &quot;{jobToDelete?.title}&quot;
                  </strong>
                  ? This action cannot be undone and will delete it immediately
                  from the public site.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button
                  isDisabled={isDeleting}
                  variant="flat"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  color="danger"
                  isLoading={isDeleting}
                  onPress={handleDeleteConfirm}
                >
                  Delete Posting
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

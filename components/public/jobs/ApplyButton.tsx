"use client";

import {
  ArrowTopRightOnSquareIcon,
  BellIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import Link from "next/link";
import { useState } from "react";
import { usePostHog } from "posthog-js/react";

export const ApplyButton = ({
  applyUrl,
  isLoggedIn,
}: {
  applyUrl: { url: string; label?: string }[];
  isLoggedIn: boolean;
}) => {
  const posthog = usePostHog();
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState<string>("");

  if (applyUrl.length === 0) return null;

  const openGuestGate = (url: string) => {
    posthog.capture("job_apply_clicked", {
      is_logged_in: false,
      url_count: applyUrl.length,
    });
    setSelectedUrl(url);
    setIsGateOpen(true);
  };

  if (applyUrl.length === 1) {
    if (!isLoggedIn) {
      return (
        <>
          <Button
            color="primary"
            endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
            onPress={() => {
              openGuestGate(applyUrl[0].url);
            }}
          >
            {applyUrl[0].label ?? "Apply"}
          </Button>
          <ApplyGateModal
            isOpen={isGateOpen}
            selectedUrl={selectedUrl}
            onOpenChange={setIsGateOpen}
          />
        </>
      );
    }

    return (
      <Button
        as={Link}
        color="primary"
        endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
        href={applyUrl[0].url}
        target="_blank"
        onPress={() =>
          posthog.capture("job_apply_clicked", {
            is_logged_in: true,
            url_count: 1,
          })
        }
      >
        {applyUrl[0].label ?? "Apply"}
      </Button>
    );
  }

  return (
    <>
      <Popover backdrop="blur" placement="bottom-start">
        <PopoverTrigger>
          <Button className="w-full" color="primary">
            Apply
          </Button>
        </PopoverTrigger>
        <PopoverContent>
          <div className="flex flex-col gap-2 p-2 min-w-[200px]">
            {applyUrl.map((ad, idx) =>
              isLoggedIn ? (
                <Button
                  key={idx}
                  as={Link}
                  className="justify-start"
                  color="primary"
                  endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
                  href={ad.url}
                  target="_blank"
                  variant="flat"
                  onPress={() =>
                    posthog.capture("job_apply_clicked", {
                      is_logged_in: true,
                      url_count: applyUrl.length,
                    })
                  }
                >
                  {ad.label ?? `Link ${idx + 1}`}
                </Button>
              ) : (
                <Button
                  key={idx}
                  className="justify-start"
                  color="primary"
                  endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
                  variant="flat"
                  onPress={() => {
                    openGuestGate(ad.url);
                  }}
                >
                  {ad.label ?? `Link ${idx + 1}`}
                </Button>
              ),
            )}
          </div>
        </PopoverContent>
      </Popover>
      <ApplyGateModal
        isOpen={isGateOpen}
        selectedUrl={selectedUrl}
        onOpenChange={setIsGateOpen}
      />
    </>
  );
};

function ApplyGateModal({
  isOpen,
  onOpenChange,
  selectedUrl,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  selectedUrl: string;
}) {
  return (
    <Modal
      backdrop="blur"
      className="m-4 py-4"
      isOpen={isOpen}
      placement="center"
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 pb-0">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                <BellIcon className="text-primary w-8 h-8" />
              </div>
              <span className="text-base font-semibold leading-snug">
                About to apply? Don&apos;t miss the deadline later
              </span>
            </ModalHeader>
            <ModalBody>
              <p className="text-sm text-default-500">
                Save this job and get reminders before it closes.
              </p>
            </ModalBody>
            <ModalFooter className="flex flex-col md:flex-row gap-2 pt-2">
              <Button fullWidth as={Link} color="primary" href="/login">
                Save & Continue
              </Button>
              <Button
                fullWidth
                as={Link}
                href={selectedUrl}
                target="_blank"
                variant="flat"
                onPress={onClose}
              >
                Apply Without Saving
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

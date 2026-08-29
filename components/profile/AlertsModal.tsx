import { useState, useTransition, useMemo, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { LuPhone } from "react-icons/lu";

import { createClient } from "@/lib/supabase/client";

interface AlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  onSuccess: (updatedProfile: any) => void;
}

export default function AlertsModal({
  isOpen,
  onClose,
  userId,
  profile,
  onSuccess,
}: AlertsModalProps) {
  const supabase = useMemo(() => createClient(), []);
  const [isUpdating, startUpdateTransition] = useTransition();

  // Internal Form States
  const [editPhone, setEditPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Sync internal state when modal opens
  useEffect(() => {
    if (isOpen && profile) {
      setEditPhone(profile.phone_number ?? "");
      setErrorMsg("");
    }
  }, [isOpen, profile]);

  const handleSave = () => {
    const cleanPhone = editPhone.replace(/\D/g, "");

    if (cleanPhone.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");

      return;
    }

    setErrorMsg("");
    startUpdateTransition(async () => {
      try {
        const { error } = await supabase.from("profiles").upsert({
          id: userId,
          email: profile.email,
          phone_number: cleanPhone,
          updated_at: new Date().toISOString(),
        });

        if (error) {
          setErrorMsg("Failed to save contact info.");
        } else {
          onSuccess({ ...profile, phone_number: cleanPhone });
          onClose();
        }
      } catch (err) {
        setErrorMsg("An unexpected error occurred. Please try again.");
      }
    });
  };

  return (
    <Modal
      backdrop="blur"
      classNames={{
        base: "bg-white dark:bg-[#0f0b26] border border-slate-100 dark:border-[#26204d] rounded-[2rem]",
        header: "border-b border-slate-100 dark:border-white/5",
        footer: "border-t border-slate-100 dark:border-white/5 pb-24 sm:pb-4",
      }}
      isOpen={isOpen}
      onClose={onClose}
    >
      <ModalContent>
        <ModalHeader className="flex gap-2 items-center text-slate-900 dark:text-white">
          <LuPhone className="h-5 w-5 text-[#9d31bd] dark:text-[#dca0f2]" />
          <span>Edit Alert Details</span>
        </ModalHeader>
        <ModalBody className="py-6 space-y-5 text-slate-900 dark:text-[#f5f2ff]">
          {/* Phone Number */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              WhatsApp Phone Number
            </span>
            <div className="flex gap-2 items-center">
              <span className="font-bold text-sm text-slate-400 border border-slate-200 dark:border-[#382f6e] rounded-xl px-4 py-3 bg-slate-50 dark:bg-[#1a153b] shrink-0">
                +91
              </span>
              <Input
                classNames={{
                  inputWrapper:
                    "bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl hover:bg-slate-50/70 focus-within:border-[#9d31bd] w-full",
                }}
                disabled={isUpdating}
                maxLength={10}
                placeholder="Enter 10-digit number"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
              />
            </div>
            <p className="text-[10px] text-slate-400 italic mt-1 leading-relaxed">
              Provide your active WhatsApp number. We will send you instant
              notifications for exams, admit cards, and job updates.
            </p>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-red-500 dark:text-red-400 bg-red-500/10 rounded-xl p-3 border border-red-500/20">
              {errorMsg}
            </p>
          )}
        </ModalBody>
        <ModalFooter>
          <Button
            className="rounded-xl border border-slate-200 dark:border-white/5 bg-transparent font-medium text-slate-950 dark:text-slate-200"
            disabled={isUpdating}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="bg-[#9d31bd] dark:bg-[#e79cff] text-white dark:text-[#120e24] font-bold rounded-xl"
            isLoading={isUpdating}
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

import { useState, useTransition, useMemo, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { LuUser } from "react-icons/lu";

import { createClient } from "@/lib/supabase/client";

import { CategoryObj, StateObj } from "./types";

interface PersonalDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  masterCategories: CategoryObj[];
  masterStates: StateObj[];
  onSuccess: (updatedProfile: any) => void;
}

export default function PersonalDetailsModal({
  isOpen,
  onClose,
  userId,
  profile,
  masterCategories,
  masterStates,
  onSuccess,
}: PersonalDetailsModalProps) {
  const supabase = useMemo(() => createClient(), []);
  const [isUpdating, startUpdateTransition] = useTransition();

  // Internal states
  const [editName, setEditName] = useState("");
  const [editDob, setEditDob] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editState, setEditState] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Sync internal state when modal opens
  useEffect(() => {
    if (isOpen && profile) {
      setEditName(profile.name ?? "");
      setEditDob(profile.date_of_birth ?? "");
      setEditCategory(profile.category_id ? String(profile.category_id) : "");
      setEditState(
        profile.domicile_state_id ? String(profile.domicile_state_id) : "",
      );
      setErrorMsg("");
    }
  }, [isOpen, profile]);

  const handleSave = () => {
    if (!editName.trim()) {
      setErrorMsg("Please enter your full name.");

      return;
    }
    if (!editDob) {
      setErrorMsg("Please enter your date of birth.");

      return;
    }
    if (!editCategory) {
      setErrorMsg("Please select a reservation category.");

      return;
    }
    if (!editState) {
      setErrorMsg("Please select your domicile state.");

      return;
    }

    setErrorMsg("");
    startUpdateTransition(async () => {
      try {
        const { error } = await supabase.from("profiles").upsert({
          id: userId,
          email: profile.email,
          name: editName.trim(),
          date_of_birth: editDob,
          category_id: Number(editCategory),
          domicile_state_id: Number(editState),
          updated_at: new Date().toISOString(),
        });

        if (error) {
          setErrorMsg("Failed to save. Please try again.");
        } else {
          onSuccess({
            ...profile,
            name: editName.trim(),
            date_of_birth: editDob,
            category_id: Number(editCategory),
            domicile_state_id: Number(editState),
          });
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
          <LuUser className="h-5 w-5 text-[#9d31bd] dark:text-[#dca0f2]" />
          <span>Edit Personal Details</span>
        </ModalHeader>
        <ModalBody className="py-6 space-y-5 text-slate-900 dark:text-[#f5f2ff]">
          {/* Name */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Full Name
            </span>
            <Input
              classNames={{
                inputWrapper:
                  "bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl hover:bg-slate-50/70 focus-within:border-[#9d31bd]",
              }}
              disabled={isUpdating}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
          </div>

          {/* DOB */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Date of Birth
            </span>
            <Input
              classNames={{
                inputWrapper:
                  "bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl hover:bg-slate-50/70",
              }}
              disabled={isUpdating}
              type="date"
              value={editDob}
              onChange={(e) => setEditDob(e.target.value)}
            />
          </div>

          {/* Category Dropdown */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Reservation Category
            </span>
            <select
              className="w-full bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-[#9d31bd] text-slate-900 dark:text-[#f2ecff]"
              disabled={isUpdating}
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              {masterCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Domicile State */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Domicile State
            </span>
            <select
              className="w-full bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-[#9d31bd] text-slate-900 dark:text-[#f2ecff]"
              disabled={isUpdating}
              value={editState}
              onChange={(e) => setEditState(e.target.value)}
            >
              <option value="">Select State</option>
              {masterStates.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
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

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
import { Divider } from "@heroui/divider";
import { AnimatePresence, motion } from "framer-motion";
import { LuSettings, LuCheck } from "react-icons/lu";

import { createClient } from "@/lib/supabase/client";

import { SectorObj, FunctionalAreaObj } from "./types";

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  preferences: any;
  experience: any;
  masterSectors: SectorObj[];
  masterFunctionalAreas: FunctionalAreaObj[];
  onSuccess: (updatedPrefs: any, updatedExp: any) => void;
}

export default function PreferencesModal({
  isOpen,
  onClose,
  userId,
  preferences,
  experience,
  masterSectors,
  masterFunctionalAreas,
  onSuccess,
}: PreferencesModalProps) {
  const supabase = useMemo(() => createClient(), []);
  const [isUpdating, startUpdateTransition] = useTransition();

  // Internal Form States
  const [editSectors, setEditSectors] = useState<number[]>([]);
  const [editExpType, setEditExpType] = useState<"Fresher" | "Experienced">(
    "Fresher",
  );
  const [editExpYears, setEditExpYears] = useState("0");
  const [editFuncArea, setEditFuncArea] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Sync internal state when modal opens
  useEffect(() => {
    if (isOpen) {
      setEditSectors(preferences?.preferred_sector_ids ?? []);
      if (experience) {
        setEditExpType("Experienced");
        setEditExpYears(String(experience.exp_years));
        setEditFuncArea(String(experience.functional_area_id));
      } else {
        setEditExpType("Fresher");
        setEditExpYears("0");
        setEditFuncArea("");
      }
      setErrorMsg("");
    }
  }, [isOpen, preferences, experience]);

  const handleSave = () => {
    if (editSectors.length === 0) {
      setErrorMsg("Please select at least one job sector.");

      return;
    }
    if (editSectors.length > 3) {
      setErrorMsg("You can select up to 3 sectors.");

      return;
    }
    if (
      editExpType === "Experienced" &&
      (!editFuncArea || Number(editExpYears) < 0 || Number(editExpYears) > 40)
    ) {
      setErrorMsg(
        "Please provide a valid functional area and years of experience (0-40).",
      );

      return;
    }

    setErrorMsg("");
    startUpdateTransition(async () => {
      try {
        // 1. Save preferences
        const { error: prefError } = await supabase
          .from("user_preferences")
          .upsert({
            user_id: userId,
            preferred_sector_ids: editSectors,
            alert_frequency: "daily",
            updated_at: new Date().toISOString(),
          });

        if (prefError) {
          setErrorMsg("Failed to save sector preferences.");

          return;
        }

        let nextExperience = null;

        // 2. Handle experience details
        if (editExpType === "Fresher") {
          const { error: delError } = await supabase
            .from("user_experiences")
            .delete()
            .eq("user_id", userId);

          if (delError) {
            setErrorMsg("Failed to clear previous experience.");

            return;
          }
        } else {
          const { error: expError } = await supabase
            .from("user_experiences")
            .upsert({
              user_id: userId,
              exp_years: Number(editExpYears),
              functional_area_id: Number(editFuncArea),
            });

          if (expError) {
            setErrorMsg("Failed to save experience details.");

            return;
          }
          nextExperience = {
            user_id: userId,
            exp_years: Number(editExpYears),
            functional_area_id: Number(editFuncArea),
          };
        }

        onSuccess(
          {
            ...preferences,
            preferred_sector_ids: editSectors,
          },
          nextExperience,
        );
        onClose();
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
      size="lg"
      onClose={onClose}
    >
      <ModalContent>
        <ModalHeader className="flex gap-2 items-center text-slate-900 dark:text-white">
          <LuSettings className="h-5 w-5 text-[#9d31bd] dark:text-[#dca0f2]" />
          <span>Edit Preferences</span>
        </ModalHeader>
        <ModalBody className="py-6 space-y-6 max-h-[60vh] overflow-y-auto text-slate-900 dark:text-[#f5f2ff]">
          {/* Preferred Sectors Checklist (Max 3) */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                Preferred Sectors
              </span>
              <span className="text-[10px] text-slate-400 font-semibold">
                {editSectors.length} of 3 selected
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {masterSectors.map((s) => {
                const isChecked = editSectors.includes(s.id);

                return (
                  <button
                    key={s.id}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left text-xs transition duration-200 ${
                      isChecked
                        ? "border-[#9d31bd] bg-[#9d31bd]/5 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/5 dark:text-[#e79cff]"
                        : "border-slate-100 dark:border-[#251e3a] bg-slate-50/50 dark:bg-transparent"
                    }`}
                    type="button"
                    onClick={() => {
                      if (isChecked) {
                        setEditSectors((prev) =>
                          prev.filter((id) => id !== s.id),
                        );
                      } else {
                        if (editSectors.length >= 3) {
                          setErrorMsg("You can select a maximum of 3 sectors.");
                        } else {
                          setErrorMsg("");
                          setEditSectors((prev) => [...prev, s.id]);
                        }
                      }
                    }}
                  >
                    <div
                      className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                        isChecked
                          ? "bg-[#9d31bd] dark:bg-[#e79cff] border-[#9d31bd] dark:border-[#e79cff] text-white dark:text-[#120e24]"
                          : "border-slate-300 dark:border-white/10"
                      }`}
                    >
                      {isChecked && <LuCheck className="h-3 w-3" />}
                    </div>
                    <span className="font-semibold truncate text-slate-900 dark:text-[#f2ecff]">
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <Divider className="bg-slate-100 dark:bg-white/5" />

          {/* Experience Level Selector */}
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
              Experience Details
            </span>

            <div className="grid grid-cols-2 gap-4">
              <button
                className={`py-3.5 px-5 rounded-2xl border text-center font-bold text-sm transition-all duration-200 ${
                  editExpType === "Fresher"
                    ? "border-[#9d31bd] bg-[#9d31bd]/5 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/5 dark:text-[#e79cff]"
                    : "border-slate-200 dark:border-[#251e3a] text-slate-900 dark:text-[#cabfd8]"
                }`}
                type="button"
                onClick={() => setEditExpType("Fresher")}
              >
                Fresher
              </button>
              <button
                className={`py-3.5 px-5 rounded-2xl border text-center font-bold text-sm transition-all duration-200 ${
                  editExpType === "Experienced"
                    ? "border-[#9d31bd] bg-[#9d31bd]/5 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/5 dark:text-[#e79cff]"
                    : "border-slate-200 dark:border-[#251e3a] text-slate-900 dark:text-[#cabfd8]"
                }`}
                type="button"
                onClick={() => setEditExpType("Experienced")}
              >
                Experienced
              </button>
            </div>

            {/* Experienced Details Fields */}
            <AnimatePresence>
              {editExpType === "Experienced" && (
                <motion.div
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-4 pt-2 overflow-hidden"
                  exit={{ opacity: 0, height: 0 }}
                  initial={{ opacity: 0, height: 0 }}
                >
                  {/* Functional Area dropdown */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Functional Area
                    </span>
                    <select
                      className="w-full bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-[#9d31bd] text-slate-900 dark:text-[#f2ecff]"
                      value={editFuncArea}
                      onChange={(e) => setEditFuncArea(e.target.value)}
                    >
                      <option value="">Select Functional Area</option>
                      {masterFunctionalAreas.map((fa) => (
                        <option key={fa.id} value={fa.id}>
                          {fa.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Years of Experience input */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Years of Experience
                    </span>
                    <Input
                      classNames={{
                        inputWrapper:
                          "bg-slate-50 dark:bg-[#1a153b] border border-slate-200 dark:border-[#382f6e] rounded-xl hover:bg-slate-50/70 focus-within:border-[#9d31bd]",
                      }}
                      max="40"
                      min="0"
                      type="number"
                      value={editExpYears}
                      onChange={(e) => setEditExpYears(e.target.value)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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

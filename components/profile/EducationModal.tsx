import { useState, useTransition, useMemo, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Divider } from "@heroui/divider";
import { LuGraduationCap, LuPlus, LuTrash2, LuCheck } from "react-icons/lu";

import { createClient } from "@/lib/supabase/client";

import {
  UserQualInput,
  LevelObj,
  DegreeObj,
  SpecializationObj,
  CertificationObj,
} from "./types";

interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  qualifications: UserQualInput[];
  masterLevels: LevelObj[];
  masterDegrees: DegreeObj[];
  masterSpecializations: SpecializationObj[];
  masterCertifications: CertificationObj[];
  onSuccess: (updatedQuals: UserQualInput[], updatedProfile: any) => void;
}

export default function EducationModal({
  isOpen,
  onClose,
  userId,
  profile,
  qualifications,
  masterLevels,
  masterDegrees,
  masterSpecializations,
  masterCertifications,
  onSuccess,
}: EducationModalProps) {
  const supabase = useMemo(() => createClient(), []);
  const [isUpdating, startUpdateTransition] = useTransition();

  // Internal Form States
  const [editQuals, setEditQuals] = useState<UserQualInput[]>([]);
  const [editCerts, setEditCerts] = useState<number[]>([]);
  const [errorMsg, setErrorMsg] = useState("");

  // Sync internal state when modal opens
  useEffect(() => {
    if (isOpen) {
      setEditQuals(qualifications.map((q) => ({ ...q })));
      setEditCerts(profile?.certification_ids ?? []);
      setErrorMsg("");
    }
  }, [isOpen, qualifications, profile]);

  const handleSave = () => {
    if (editQuals.some((q) => !q.levelId || !q.degreeId)) {
      setErrorMsg("Please fill both level and degree for all qualifications.");

      return;
    }

    setErrorMsg("");
    startUpdateTransition(async () => {
      try {
        // 1. Delete previous qualifications
        const { error: delError } = await supabase
          .from("user_qualifications")
          .delete()
          .eq("user_id", userId);

        if (delError) {
          setErrorMsg("Failed to clear previous qualifications.");

          return;
        }

        // 2. Insert new qualifications if list is not empty
        if (editQuals.length > 0) {
          const inserts = editQuals.map((q) => ({
            user_id: userId,
            qualification_level_id: Number(q.levelId),
            degree_id: Number(q.degreeId),
            specialization_id: q.specializationId
              ? Number(q.specializationId)
              : null,
            updated_at: new Date().toISOString(),
          }));

          const { error: insError } = await supabase
            .from("user_qualifications")
            .insert(inserts);

          if (insError) {
            setErrorMsg("Failed to save new qualifications.");

            return;
          }
        }

        // 3. Save certifications array in profile
        const { error: profError } = await supabase.from("profiles").upsert({
          id: userId,
          email: profile.email,
          certification_ids: editCerts,
          updated_at: new Date().toISOString(),
        });

        if (profError) {
          setErrorMsg("Failed to save certifications.");

          return;
        }

        onSuccess(
          editQuals.map((q) => ({ ...q })),
          { ...profile, certification_ids: editCerts },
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
          <LuGraduationCap className="h-5 w-5 text-[#9d31bd] dark:text-[#dca0f2]" />
          <span>Edit Education details</span>
        </ModalHeader>
        <ModalBody className="py-6 space-y-6 max-h-[60vh] overflow-y-auto text-slate-900 dark:text-[#f5f2ff]">
          {/* Qualifications Builder */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                Qualifications
              </span>
              <Button
                className="bg-[#9d31bd]/10 text-[#9d31bd] dark:bg-[#e293ff]/10 dark:text-[#e293ff] rounded-xl font-bold text-xs"
                size="sm"
                onClick={() =>
                  setEditQuals((prev) => [
                    ...prev,
                    {
                      id: crypto.randomUUID(),
                      levelId: "",
                      degreeId: "",
                      specializationId: "",
                    },
                  ])
                }
              >
                <LuPlus className="h-3 w-3 mr-1" /> Add Degree
              </Button>
            </div>

            {editQuals.length === 0 && (
              <p className="text-xs text-slate-400 italic">
                No qualifications added.
              </p>
            )}

            <div className="space-y-4">
              {editQuals.map((q, idx) => {
                const degreeOptions = masterDegrees.filter(
                  (d) => d.qualification_level_id === Number(q.levelId),
                );
                const specOptions = masterSpecializations.filter(
                  (s) => s.degree_id === Number(q.degreeId),
                );

                return (
                  <div
                    key={q.id}
                    className="p-4 border border-slate-100 dark:border-[#2b2254] rounded-2xl bg-slate-50/50 dark:bg-white/[0.01] relative space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#9d31bd] dark:text-[#e79cff]">
                        Qualification #{idx + 1}
                      </span>
                      <button
                        className="p-1.5 rounded-full hover:bg-red-500/10 text-red-500 transition"
                        type="button"
                        onClick={() =>
                          setEditQuals((prev) =>
                            prev.filter((item) => item.id !== q.id),
                          )
                        }
                      >
                        <LuTrash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Level */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Level
                        </span>
                        <select
                          className="w-full bg-white dark:bg-[#150f38] border border-slate-200 dark:border-[#382f6e] rounded-xl px-2 py-2 text-xs focus:outline-none focus:border-[#9d31bd] text-slate-900 dark:text-[#f2ecff]"
                          value={q.levelId}
                          onChange={(e) =>
                            setEditQuals((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? {
                                      ...item,
                                      levelId: e.target.value,
                                      degreeId: "",
                                      specializationId: "",
                                    }
                                  : item,
                              ),
                            )
                          }
                        >
                          <option value="">Select</option>
                          {masterLevels.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Degree */}
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Degree
                        </span>
                        <select
                          className="w-full bg-white dark:bg-[#150f38] border border-slate-200 dark:border-[#382f6e] rounded-xl px-2 py-2 text-xs focus:outline-none focus:border-[#9d31bd] disabled:opacity-50 text-slate-900 dark:text-[#f2ecff]"
                          disabled={!q.levelId}
                          value={q.degreeId}
                          onChange={(e) =>
                            setEditQuals((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? {
                                      ...item,
                                      degreeId: e.target.value,
                                      specializationId: "",
                                    }
                                  : item,
                              ),
                            )
                          }
                        >
                          <option value="">Select</option>
                          {degreeOptions.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Specialization */}
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Specialization
                        </span>
                        <select
                          className="w-full bg-white dark:bg-[#150f38] border border-slate-200 dark:border-[#382f6e] rounded-xl px-2 py-2 text-xs focus:outline-none focus:border-[#9d31bd] disabled:opacity-50 text-slate-900 dark:text-[#f2ecff]"
                          disabled={!q.degreeId}
                          value={q.specializationId}
                          onChange={(e) =>
                            setEditQuals((prev) =>
                              prev.map((item) =>
                                item.id === q.id
                                  ? {
                                      ...item,
                                      specializationId: e.target.value,
                                    }
                                  : item,
                              ),
                            )
                          }
                        >
                          <option value="">General / None</option>
                          {specOptions.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Divider className="bg-slate-100 dark:bg-white/5" />

          {/* Certifications Checklist */}
          <div className="space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block">
              Certifications
            </span>
            <div className="grid grid-cols-2 gap-3">
              {masterCertifications.map((c) => {
                const isChecked = editCerts.includes(c.id);

                return (
                  <button
                    key={c.id}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left text-xs transition duration-200 ${
                      isChecked
                        ? "border-[#9d31bd] bg-[#9d31bd]/5 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/5 dark:text-[#e79cff]"
                        : "border-slate-100 dark:border-[#251e3a] bg-slate-50/50 dark:bg-transparent"
                    }`}
                    type="button"
                    onClick={() =>
                      setEditCerts((prev) =>
                        isChecked
                          ? prev.filter((id) => id !== c.id)
                          : [...prev, c.id],
                      )
                    }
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
                      {c.name}
                    </span>
                  </button>
                );
              })}
            </div>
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

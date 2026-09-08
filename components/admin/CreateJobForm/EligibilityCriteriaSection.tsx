"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { Card, CardBody, CardHeader } from "@heroui/card";
import {
  LuPlus,
  LuTrash,
  LuGraduationCap,
  LuShieldAlert,
} from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";

import { JobFormValues } from "@/types/addjob";
import { normalizeString } from "@/utils/helpers";

interface MasterListProps {
  qualificationLevels: { id: number; name: string }[];
  degrees: { id: number; name: string; qualification_level_id: number }[];
  specializations: { id: number; name: string; degree_id: number | null }[];
  functionalAreas: { id: number; name: string }[];
  certifications: { id: number; name: string }[];
  values?: JobFormValues;
}

interface EligibilityRequirement {
  id: string; // temp client id
  qualification_level_id: string;
  degree_id: string;
  specialization_id: string;
  functional_area_id: string;
  exp_years_required: string;
  required_certification_ids: string[];
}

interface EligibilityGroup {
  id: string; // temp client id
  role_name?: string;
  requirements: EligibilityRequirement[];
}

export default function EligibilityCriteriaSection({
  qualificationLevels,
  degrees,
  specializations,
  functionalAreas,
  certifications,
  values,
}: MasterListProps) {
  const customFilter = (text: string, inputValue: string): boolean => {
    return normalizeString(text).includes(normalizeString(inputValue));
  };

  // Start with one default group containing one default requirement
  const [groups, setGroups] = useState<EligibilityGroup[]>([
    {
      id: crypto.randomUUID(),
      role_name: "",
      requirements: [
        {
          id: crypto.randomUUID(),
          qualification_level_id: "",
          degree_id: "",
          specialization_id: "",
          functional_area_id: "",
          exp_years_required: "0",
          required_certification_ids: [],
        },
      ],
    },
  ]);

  // Clean serialization to hidden input
  const [serializedData, setSerializedData] = useState("");

  useEffect(() => {
    if (values?.eligibility_criteria) {
      try {
        const parsed =
          typeof values.eligibility_criteria === "string"
            ? JSON.parse(values.eligibility_criteria)
            : values.eligibility_criteria;

        if (Array.isArray(parsed) && parsed.length > 0) {
          const mapped = parsed.map((g: any) => ({
            id: g.id || crypto.randomUUID(),
            role_name: g.role_name || g.roleName || "",
            requirements: (g.requirements || []).map((r: any) => ({
              id: r.id || crypto.randomUUID(),
              qualification_level_id: r.qualification_level_id
                ? String(r.qualification_level_id)
                : "",
              degree_id: r.degree_id ? String(r.degree_id) : "",
              specialization_id: r.specialization_id
                ? String(r.specialization_id)
                : "",
              functional_area_id: r.functional_area_id
                ? String(r.functional_area_id)
                : "",
              exp_years_required: r.exp_years_required
                ? String(r.exp_years_required)
                : "0",
              required_certification_ids: (
                r.required_certification_ids || []
              ).map(String),
            })),
          }));

          setGroups(mapped);
        }
      } catch (e) {
        console.error("Error parsing eligibility criteria:", e);
      }
    }
  }, [values?.eligibility_criteria]);

  useEffect(() => {
    // Filter out incomplete requirements before serializing
    const validGroups = groups
      .map((g) => ({
        ...g,
        role_name: g.role_name || "",
        requirements: g.requirements.filter((r) => r.qualification_level_id),
      }))
      .filter((g) => g.requirements.length > 0);

    setSerializedData(JSON.stringify(validGroups));
  }, [groups]);

  // Add a new OR Group
  const addGroup = () => {
    setGroups([
      ...groups,
      {
        id: crypto.randomUUID(),
        role_name: "",
        requirements: [
          {
            id: crypto.randomUUID(),
            qualification_level_id: "",
            degree_id: "",
            specialization_id: "",
            functional_area_id: "",
            exp_years_required: "0",
            required_certification_ids: [],
          },
        ],
      },
    ]);
  };

  // Update role_name for a group
  const updateGroupRoleName = (groupId: string, roleName: string) => {
    setGroups(
      groups.map((g) => {
        if (g.id !== groupId) return g;
        return { ...g, role_name: roleName };
      }),
    );
  };

  // Delete an OR Group
  const deleteGroup = (groupId: string) => {
    setGroups(groups.filter((g) => g.id !== groupId));
  };

  // Add an AND Requirement within a group
  const addRequirement = (groupId: string) => {
    setGroups(
      groups.map((g) => {
        if (g.id !== groupId) return g;

        return {
          ...g,
          requirements: [
            ...g.requirements,
            {
              id: crypto.randomUUID(),
              qualification_level_id: "",
              degree_id: "",
              specialization_id: "",
              functional_area_id: "",
              exp_years_required: "0",
              required_certification_ids: [],
            },
          ],
        };
      }),
    );
  };

  // Delete a requirement from a group
  const deleteRequirement = (groupId: string, requirementId: string) => {
    setGroups(
      groups.map((g) => {
        if (g.id !== groupId) return g;

        return {
          ...g,
          requirements: g.requirements.filter((r) => r.id !== requirementId),
        };
      }),
    );
  };

  // Update requirement field
  const updateRequirement = (
    groupId: string,
    requirementId: string,
    updates: Partial<EligibilityRequirement>,
  ) => {
    setGroups(
      groups.map((g) => {
        if (g.id !== groupId) return g;

        return {
          ...g,
          requirements: g.requirements.map((r) => {
            if (r.id !== requirementId) return r;

            // Reset downstream selections if dependency changes
            const newReq = { ...r, ...updates };

            if (updates.qualification_level_id !== undefined) {
              newReq.degree_id = "";
              newReq.specialization_id = "";
            } else if (updates.degree_id !== undefined) {
              newReq.specialization_id = "";
            }

            return newReq;
          }),
        };
      }),
    );
  };

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-divider pb-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <LuGraduationCap className="text-purple-500" size={24} />
            Job Eligibility Criteria Builder
          </h2>
          <p className="text-xs text-default-500 mt-1">
            Build complex requirements. Groups represent{" "}
            <strong className="text-purple-400">OR paths</strong> (e.g. Path 1
            OR Path 2). Requirements inside a group represent{" "}
            <strong className="text-emerald-400">AND conditions</strong> (e.g.
            degree AND certification).
          </p>
        </div>
        <Button
          color="secondary"
          size="sm"
          startContent={<LuPlus />}
          variant="shadow"
          onClick={addGroup}
        >
          Add OR Eligibility Group
        </Button>
      </div>

      {/* Hidden input to pass data through standard HTML forms */}
      <input name="eligibility_criteria" type="hidden" value={serializedData} />

      <div className="space-y-6">
        <AnimatePresence initial={false}>
          {groups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="border border-divider bg-content1/20 dark:bg-content1/5 shadow-md hover:border-purple-500/30 transition-all duration-300">
                <CardHeader className="flex justify-between items-center bg-content2/40 px-6 py-3 border-b border-divider">
                  <div className="flex items-center gap-2">
                    <span className="h-6 px-2.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                      PATH {groupIdx + 1}
                    </span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Eligibility Path (OR Condition)
                    </span>
                  </div>
                  {groups.length > 1 && (
                    <Button
                      isIconOnly
                      color="danger"
                      size="sm"
                      variant="light"
                      onClick={() => deleteGroup(group.id)}
                    >
                      <LuTrash size={16} />
                    </Button>
                  )}
                </CardHeader>
                <CardBody className="p-6 space-y-6">
                  <div className="max-w-md">
                    <Input
                      label="Role Name"
                      placeholder="e.g. Grade IV — Peon"
                      value={group.role_name || ""}
                      variant="bordered"
                      description="Leave blank if this path leads to the same role as your other paths"
                      onValueChange={(val) => updateGroupRoleName(group.id, val)}
                    />
                  </div>
                  <div className="space-y-4">
                    <AnimatePresence initial={false}>
                      {group.requirements.map((req, reqIdx) => {
                        // Filter degrees for selected level
                        const filteredDegrees = degrees.filter(
                          (d) =>
                            String(d.qualification_level_id) ===
                            req.qualification_level_id,
                        );

                        // Filter specs for selected degree
                        const filteredSpecs = specializations.filter(
                          (s) => String(s.degree_id) === req.degree_id,
                        );

                        return (
                          <motion.div
                            key={req.id}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-4 rounded-xl border border-divider/50 bg-content2/30 dark:bg-black/10 hover:shadow-inner transition-all duration-300 space-y-4 relative group"
                            exit={{ opacity: 0, x: -30 }}
                            initial={{ opacity: 0, x: 30 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="flex items-center justify-between border-b border-divider/30 pb-2">
                              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                                {reqIdx > 0 && (
                                  <span className="text-[10px] text-default-400 font-normal mr-1">
                                    AND
                                  </span>
                                )}
                                Qualification Requirement {reqIdx + 1}
                              </span>
                              {group.requirements.length > 1 && (
                                <Button
                                  isIconOnly
                                  color="danger"
                                  size="sm"
                                  variant="light"
                                  onClick={() =>
                                    deleteRequirement(group.id, req.id)
                                  }
                                >
                                  <LuTrash size={14} />
                                </Button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {/* Qualification Level */}
                              <Autocomplete
                                isRequired
                                label="Qualification Level"
                                placeholder="Select level"
                                selectedKey={req.qualification_level_id || null}
                                variant="bordered"
                                defaultFilter={customFilter}
                                onSelectionChange={(key) =>
                                  updateRequirement(group.id, req.id, {
                                    qualification_level_id: key
                                      ? String(key)
                                      : "",
                                  })
                                }
                              >
                                {qualificationLevels.map((lvl) => (
                                  <AutocompleteItem key={String(lvl.id)} textValue={lvl.name}>
                                    {lvl.name}
                                  </AutocompleteItem>
                                ))}
                              </Autocomplete>

                              {/* Degree Select */}
                              <Autocomplete
                                isDisabled={!req.qualification_level_id}
                                label="Degree (Optional)"
                                placeholder="Select degree"
                                selectedKey={req.degree_id || null}
                                variant="bordered"
                                defaultFilter={customFilter}
                                onSelectionChange={(key) =>
                                  updateRequirement(group.id, req.id, {
                                    degree_id: key ? String(key) : "",
                                  })
                                }
                              >
                                {filteredDegrees.map((deg) => (
                                  <AutocompleteItem key={String(deg.id)} textValue={deg.name}>
                                    {deg.name}
                                  </AutocompleteItem>
                                ))}
                              </Autocomplete>

                              {/* Specialization Select */}
                              <Autocomplete
                                isDisabled={
                                  !req.degree_id || filteredSpecs.length === 0
                                }
                                label="Specialization (Optional)"
                                placeholder="Select specialization"
                                selectedKey={req.specialization_id || null}
                                variant="bordered"
                                defaultFilter={customFilter}
                                onSelectionChange={(key) =>
                                  updateRequirement(group.id, req.id, {
                                    specialization_id: key ? String(key) : "",
                                  })
                                }
                              >
                                {filteredSpecs.map((spec) => (
                                  <AutocompleteItem key={String(spec.id)} textValue={spec.name}>
                                    {spec.name}
                                  </AutocompleteItem>
                                ))}
                              </Autocomplete>

                              {/* Functional Area */}
                              <Autocomplete
                                label="Functional Area (Optional)"
                                placeholder="Select functional area"
                                selectedKey={req.functional_area_id || null}
                                variant="bordered"
                                defaultFilter={customFilter}
                                onSelectionChange={(key) =>
                                  updateRequirement(group.id, req.id, {
                                    functional_area_id: key ? String(key) : "",
                                  })
                                }
                              >
                                {functionalAreas.map((fa) => (
                                  <AutocompleteItem key={String(fa.id)} textValue={fa.name}>
                                    {fa.name}
                                  </AutocompleteItem>
                                ))}
                              </Autocomplete>

                              {/* Experience Years */}
                              <Input
                                label="Min Experience Required (Years)"
                                min={0}
                                value={req.exp_years_required}
                                variant="bordered"
                                onValueChange={(val) =>
                                  updateRequirement(group.id, req.id, {
                                    exp_years_required: val,
                                  })
                                }
                              />

                              {/* Certifications Multi-select */}
                              <Select
                                label="Required Certifications (Optional)"
                                placeholder="Select certifications"
                                selectedKeys={
                                  new Set(
                                    req.required_certification_ids.map(String),
                                  )
                                }
                                selectionMode="multiple"
                                variant="bordered"
                                onSelectionChange={(keys) => {
                                  const ids = Array.from(keys).map(String);

                                  updateRequirement(group.id, req.id, {
                                    required_certification_ids: ids,
                                  });
                                }}
                              >
                                {certifications.map((cert) => (
                                  <SelectItem key={String(cert.id)}>
                                    {cert.name}
                                  </SelectItem>
                                ))}
                              </Select>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  <div className="flex justify-end pt-2 border-t border-divider/30">
                    <Button
                      color="success"
                      size="sm"
                      startContent={<LuPlus />}
                      variant="light"
                      onClick={() => addRequirement(group.id)}
                    >
                      Add AND Requirement
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {groups.length === 0 && (
        <div className="text-center p-8 rounded-xl border-2 border-dashed border-divider bg-content2/20 flex flex-col items-center justify-center gap-3">
          <LuShieldAlert className="text-warning animate-bounce" size={32} />
          <p className="text-sm font-semibold">
            No eligibility criteria defined.
          </p>
          <p className="text-xs text-default-500">
            Every job requires at least one eligibility path. Please add one
            below.
          </p>
          <Button
            color="secondary"
            size="sm"
            startContent={<LuPlus />}
            onClick={addGroup}
          >
            Create Eligibility Path
          </Button>
        </div>
      )}
    </div>
  );
}

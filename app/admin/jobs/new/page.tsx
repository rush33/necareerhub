"use client";

import { useState } from "react";

import PageHeader from "@/components/admin/CreateJobForm/PageHeader";
import JobDetailsSection from "@/components/admin/CreateJobForm/JobDetailsSection";
import JobClassificationSection from "@/components/admin/CreateJobForm/JobClassificationSection";
import ApplyUrlsSection from "@/components/admin/CreateJobForm/ApplyUrlsSection";
import JobNotificationSection from "@/components/admin/CreateJobForm/JobNotificationSection";
import FormFooter from "@/components/admin/CreateJobForm/FormFooter";
import { JOB_TEMPLATE } from "@/lib/constants/jobTemplate";
import { JOB_CATEGORIES } from "@/lib/constants/jobCategories";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { STATE_OPTIONS } from "@/lib/constants/states";
import { postTypeOptions } from "@/lib/constants/postType";

export default function CreateJobPage() {
  const [content, setContent] = useState(JOB_TEMPLATE);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedQualification, setSelectedQualification] = useState("");
  const [selectedPostType, setSelectedPostType] = useState("");
  const [applyUrls, setApplyUrls] = useState([{ id: "1", label: "", url: "" }]);

  const departmentOptions = [
    { key: "ssc", label: "Staff Selection Commission" },
    { key: "apsc", label: "Assam Public Service Commission" },
    { key: "railway", label: "Indian Railways Recruitment Board" },
    { key: "police", label: "Assam Police" },
  ];

  return (
    <div className="space-y-10">
      <PageHeader />

      <JobDetailsSection departmentOptions={departmentOptions} />

      <JobClassificationSection
        categoryOptions={JOB_CATEGORIES}
        postTypeOptions={postTypeOptions}
        qualificationOptions={QUALIFICATIONS}
        selectedCategory={selectedCategory}
        selectedPostType={selectedPostType}
        selectedQualification={selectedQualification}
        selectedState={selectedState}
        stateOptions={STATE_OPTIONS}
        onCategorySelect={setSelectedCategory}
        onPostTypeSelect={setSelectedPostType}
        onQualificationSelect={setSelectedQualification}
        onStateSelect={setSelectedState}
      />

      <ApplyUrlsSection entries={applyUrls} onEntriesChange={setApplyUrls} />

      <JobNotificationSection
        content={content}
        onContentChange={setContent}
        onReset={() => setContent(JOB_TEMPLATE)}
      />

      <FormFooter />
    </div>
  );
}

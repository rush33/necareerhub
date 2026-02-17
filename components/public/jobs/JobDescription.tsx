import { Card } from "@heroui/card";
import React from "react";

interface JobDescriptionProps {
  content: string;
}

export default function JobDescription({ content }: JobDescriptionProps) {
  return (
    <Card
      className="border border-default-100 rounded-xl p-4 bg-content1"
      shadow="none"
    >
      <div className="overflow-x-auto">
        <div className="text-default-700 leading-relaxed">
          <article
            className="
        /* Base Typography */
        prose prose-sm sm:prose-base max-w-none 
        text-default-700
        
        /* Headings: Make them stand out but not too huge */
        prose-headings:font-bold 
        prose-headings:text-default-900 
        prose-headings:mb-2 
        prose-headings:mt-4
        
        /* Specific Heading Sizes for your H3 usage */
        prose-h2:text-xl prose-h3:text-primary-600 prose-h2:border-b prose-h2:border-default-200 prose-h2:pb-2
        prose-h3:text-lg
        
        /* Paragraphs & Strong Text */
        prose-p:my-2 
        prose-strong:text-default-900 prose-strong:font-semibold
        
        /* Lists: Ensure bullets are visible and aligned */
        prose-ul:list-disc prose-ul:pl-5 
        prose-li:my-1 prose-li:marker:text-default-400
        
        /* Dividers (HR): Make them subtle separators */
        prose-hr:my-6 prose-hr:border-default-200
        
        /* Links */
        prose-a:text-primary prose-a:underline hover:prose-a:opacity-80

        /* TABLE STYLING */
          /* 1. The Table Container */
          prose-table:w-full 
          prose-table:border-collapse 
          prose-table:border 
          prose-table:border-divider 
          prose-table:shadow-sm
          prose-table:rounded-lg
          prose-table:overflow-hidden

          /* 2. Table Header */
prose-th:bg-default-100 
prose-th:px-3          /* Keep horizontal space */
prose-th:py-1          /* Reduce vertical space (was p-3) */
prose-th:text-left 
prose-th:text-default-900 
prose-th:font-semibold
prose-th:border-b
prose-th:border-divider
prose-th:align-middle  /* Center headers vertically */

/* 3. Table Body */
prose-td:px-3          /* Keep horizontal space */
prose-td:py-1          /* Reduce vertical space (was p-3) */
prose-td:text-default-600 
prose-td:border-b 
prose-td:border-divider
prose-td:align-middle  /* Align text to middle, not top, for short rows */
prose-td:leading-snug  /* Tighter line height for text inside cells */

          /* 4. Row Hover Effect (Optional but nice) */
          prose-tr:hover:bg-default-50 
          prose-tr:transition-colors
      "
            // eslint-disable-next-line react/jsx-sort-props
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </div>
    </Card>
  );
}

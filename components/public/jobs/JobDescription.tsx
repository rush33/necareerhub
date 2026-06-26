import { Card } from "@heroui/card";
import React, { useEffect, useRef } from "react";

import AdBanner from "../banner/AdBanner";

interface JobDescriptionProps {
  content: string;
}

export default function JobDescription({ content }: JobDescriptionProps) {
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!articleRef.current) return;

    const tables = articleRef.current.querySelectorAll("table");

    tables.forEach((table) => {
      // Prevent double wrapping
      if (table.parentElement?.classList.contains("table-scroll-wrapper"))
        return;

      const wrapper = document.createElement("div");

      wrapper.className =
        "table-scroll-wrapper overflow-x-auto w-full my-4 rounded-lg border border-divider shadow-sm";

      table.parentNode?.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }, [content]);

  const hrMatches = Array.from(content.matchAll(/<hr[^>]*>/gi));
  let part1 = content;
  let part2 = "";
  const hasAd = hrMatches.length > 0;

  if (hasAd) {
    const middleIndex = Math.floor(hrMatches.length / 2);
    const match = hrMatches[middleIndex];
    const splitPoint = match.index! + match[0].length;

    part1 = content.substring(0, splitPoint);
    part2 = content.substring(splitPoint);
  }

  return (
    <Card
      className="border border-default-100 rounded-xl p-4 bg-content1"
      shadow="none"
    >
      <div className="text-default-700 leading-relaxed">
        <article
          ref={articleRef}
          className="
            prose-div:my-0
            prose-table:my-0
            prose prose-sm sm:prose-base max-w-none text-default-700
            
            prose-headings:font-bold
            prose-headings:text-default-900
            prose-headings:mb-2
            prose-headings:mt-4

            prose-h2:text-xl
            prose-h2:border-b
            prose-h2:border-default-200
            prose-h2:pb-2

            prose-h3:text-lg
            prose-h3:text-primary-600

            prose-p:my-2
            prose-strong:text-default-900
            prose-strong:font-semibold

            prose-ul:list-disc
            prose-ul:pl-5
            prose-li:my-1
            prose-li:marker:text-default-400

            prose-hr:my-6
            prose-hr:border-default-200

            prose-a:text-primary
            prose-a:underline
            hover:prose-a:opacity-80

            prose-table:border-collapse
            prose-table:border-divider

            prose-th:bg-default-100
            prose-th:px-3
            prose-th:py-1
            prose-th:text-left
            prose-th:text-default-900
            prose-th:font-semibold
            prose-th:border-b
            prose-th:border-divider

            prose-td:px-3
            prose-td:py-1
            prose-td:text-default-600
            prose-td:border-b
            prose-td:border-divider
            prose-td:leading-snug

            prose-tr:hover:bg-default-50
            prose-tr:transition-colors
            [&_tr>th:first-child]:pl-2
            [&_tr>td:first-child]:pl-2
          "
        >
          <div dangerouslySetInnerHTML={{ __html: part1 }} />
          {hasAd && (
            <div className="my-6 min-h-[280px] w-full overflow-hidden not-prose">
              <AdBanner />
            </div>
          )}
          <div dangerouslySetInnerHTML={{ __html: part2 }} />
        </article>
      </div>
    </Card>
  );
}

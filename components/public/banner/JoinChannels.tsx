import React from "react";
import { FaWhatsapp } from "react-icons/fa";

import { WHATSAPP_LINK } from "@/lib/constants/constants";

const JoinChannels = ({ label }: { label?: string }) => {
  return (
    <div>
      <a
        className="
                inline-flex items-center gap-2
                text-xs md:text-sm
                text-green-400
                underline decoration-dotted
                underline-offset-4
                transition-opacity duration-200
                hover:opacity-80
              "
        href={WHATSAPP_LINK}
      >
        <FaWhatsapp className="w-4 h-4" />
        {label}
      </a>
    </div>
  );
};

export default JoinChannels;

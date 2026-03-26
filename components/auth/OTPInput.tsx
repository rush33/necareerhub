"use client";

import { useRef, useState } from "react";

interface OTPInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  hasError?: boolean;
  disabled?: boolean;
}

export const OTPInput = ({
  length = 6,
  onComplete,
  hasError,
  disabled,
}: OTPInputProps) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const focusInput = (index: number) => {
    inputsRef.current[index]?.focus();
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newValues = [...values];

    newValues[index] = value.slice(-1);
    setValues(newValues);

    // Move forward
    if (value && index < length - 1) {
      focusInput(index + 1);
    }

    // Auto submit
    const otp = newValues.join("");

    if (otp.length === length && !newValues.includes("")) {
      onComplete(otp);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      focusInput(index - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "");

    if (!paste) return;

    const newValues = paste.slice(0, length).split("");
    const filled = [...values];

    newValues.forEach((val, i) => {
      filled[i] = val;
    });

    setValues(filled);

    if (newValues.length === length) {
      onComplete(newValues.join(""));
    }
  };

  return (
    <div className="flex justify-center gap-2" onPaste={handlePaste}>
      {values.map((val, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el;
          }}
          className={`w-10 h-12 text-center text-xl font-mono border rounded-xl outline-none 
  ${hasError ? "border-red-500" : "border-default-300"} 
  focus:border-violet-500`}
          disabled={disabled}
          inputMode="numeric"
          maxLength={1}
          value={val}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
        />
      ))}
    </div>
  );
};

"use client";

import React from "react";

interface VerifyOtpDigitInputsProps {
  otp: string[];
  loading: boolean;
  inputRefs: React.MutableRefObject<(HTMLInputElement | null)[]>;
  onChange: (target: HTMLInputElement, index: number) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, index: number) => void;
  onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
}

export function VerifyOtpDigitInputs({
  otp,
  loading,
  inputRefs,
  onChange,
  onKeyDown,
  onPaste,
}: VerifyOtpDigitInputsProps) {
  return (
    <div className="mt-10 flex justify-between gap-3">
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          value={digit}
          onChange={(e) => onChange(e.target, index)}
          onKeyDown={(e) => onKeyDown(e, index)}
          onPaste={onPaste}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          disabled={loading}
          className="
            h-14
            w-14
            rounded-xl
            border
            border-[#1f2937]
            bg-[#111827]
            text-center
            text-xl
            font-semibold
            text-white
            outline-none
            transition
            focus:border-blue-500
            disabled:opacity-50
          "
        />
      ))}
    </div>
  );
}

import { cn } from "@/lib/utils";
import React from "react";
import type { KeyboardEvent, ClipboardEvent, ChangeEvent } from "react";

interface OTPInputFieldProps {
  length?: number;
  className?: string;
  onComplete?: (otp: string) => void;
  onChange?: (otp: string) => void;
  label?: string;
}

export const OTPinputField: React.FC<OTPInputFieldProps> = ({
  length = 6,
  onComplete,
  onChange,
  label = "Enter OTP",
  className,
}) => {
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  const [otp, setOtp] = React.useState<string[]>(Array(length).fill(""));

  const handleChange = (index: number, value: string) => {
    // Chỉ chấp nhận số
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Gọi onChange callback
    const otpString = newOtp.join("");
    onChange?.(otpString);

    // Tự động chuyển sang ô tiếp theo
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Gọi onComplete nếu đã điền đủ
    if (otpString.length === length) {
      onComplete?.(otpString);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Xóa và quay lại ô trước
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length);

    // Chỉ chấp nhận số
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < length) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);

    // Gọi onChange callback
    const otpString = newOtp.join("");
    onChange?.(otpString);

    // Focus vào ô cuối cùng được điền
    const lastFilledIndex = Math.min(pastedData.length, length) - 1;
    inputRefs.current[lastFilledIndex]?.focus();

    // Gọi onComplete nếu đã điền đủ
    if (otpString.length === length) {
      onComplete?.(otpString);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-base font-medium text-primary-foreground mb-1">
          {label}
        </label>
      )}
      <div
        className="flex gap-2 justify-center"
        role="group"
        aria-label="OTP Input Field"
      >
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[index]}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChange(index, e.target.value)
            }
            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
              handleKeyDown(index, e)
            }
            onPaste={handlePaste}
            className={cn("w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 dark:border-gray-600 rounded-md focus:border-rose-500 dark:focus:border-rose-600 focus:outline-none transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-white", className)}
          />
        ))}
      </div>
      
    </div>
  );
};

export default OTPinputField;

import React from "react";
import { cn } from "@/lib/utils";

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  showSearchIcon?: boolean;
}

const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder = "",
  className,
  showSearchIcon = false,
}) => {
  return (
    <div className="relative w-full">
      {showSearchIcon && (
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      )}

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-white dark:bg-slate-900 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:border-rose-500 dark:focus:border-rose-500 transition-colors duration-300 text-sm font-medium dark:text-white placeholder:text-slate-400",
          showSearchIcon ? "pl-10 pr-4" : "px-4",
          className
        )}
      />
    </div>
  );
};

export default Input;

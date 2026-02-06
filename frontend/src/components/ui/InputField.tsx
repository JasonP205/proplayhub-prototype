import React from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  type = "text",
  placeholder,
  register,
  error,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-base font-medium mb-1">
        {label}
      </label>

      <div
        className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700 
        focus-within:border-rose-600 transition-all duration-200"
      >
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          aria-label={`Enter your ${label.toLowerCase()}`}
          className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent 
          focus:outline-none h-10 font-semibold"
          {...register}
        />
      </div>

      {error && (
        <span className="text-rose-600 text-sm">
          {error.message}
        </span>
      )}
    </div>
  );
};

export default InputField;

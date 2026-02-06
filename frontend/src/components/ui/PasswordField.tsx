import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import type { FieldError } from "react-hook-form";

interface PasswordFieldProps {
  id?: string;
  label?: string;
  forgotLink?: string;
  register: any;
  error?: FieldError;
}
export default function PasswordField({
  id,
  label = "Password",
  forgotLink = "",
  register,
  error
}: PasswordFieldProps) {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={id} className="block text-base font-medium">
          {label}
        </label>
        {forgotLink && (
        <a
          aria-label="Forgot Password?"
          href={forgotLink}
          className="text-sm text-rose-600 hover:underline font-medium"
        >
          Forgot Password?
        </a>
        )}
      </div>

      <div
        id="password-container"
        className="flex items-center gap-2 border-b-2 border-slate-300 dark:border-slate-700 
        focus-within:border-rose-600 transition-all duration-200"
      >
        <input
          type={showPassword ? "text" : "password"}
          id={id}
          className="w-full text-sm text-slate-950 dark:text-slate-50 bg-transparent 
          focus:outline-none h-10 font-semibold"
          placeholder="••••••"
          aria-label="Enter your password"
          {...register(id)}
        />

        <div
          className="cursor-pointer text-slate-500"
          onClick={() => setShowPassword(!showPassword)}
        >
          <FontAwesomeIcon icon={showPassword ? ["fas", "eye-slash"] : ["fas", "eye"]} />
        </div>
      </div>

      {error && (
        <span className="text-rose-600 text-sm">
          {error.message}
        </span>
      )}
    </div>
  );
}

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const SSOButton: React.FC<ButtonProps> = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-slate-50 py-2 rounded-md text-md font-medium transition-colors duration-200 border border-slate-300 dark:border-none"
    >
      {children}
    </button>
  );
};

export default SSOButton;

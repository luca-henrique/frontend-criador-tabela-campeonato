import React, { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  className = "",
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-bold text-sports-muted uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        className={`glass-input px-3 py-2 text-white placeholder-white/20 ${className}`}
        {...props}
      />
    </div>
  );
};

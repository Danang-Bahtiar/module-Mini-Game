import React from "react";

type InputFieldProps = {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  error?: string;
  helperText?: string;
};

export const InputField = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
  error,
  helperText,
}: InputFieldProps) => {
  const baseInputStyle =
    "mg-w-full mg-text-center mg-px-4 mg-py-2 mg-border mg-rounded-xl mg-shadow-sm focus:mg-outline-none mg-transition-colors";
  const errorStyle = error
    ? "mg-border-red-500 focus:mg-ring-red-400"
    : "mg-border-gray-300 focus:mg-ring-blue-500";

  return (
    <div className={`mg-mb-4 ${className}`}>
      {label && <label className="mg-block mg-mb-1 mg-text-sm mg-font-medium mg-text-gray-700">{label}</label>}

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`${baseInputStyle} ${errorStyle}`}
      />

      {helperText && !error && (
        <p className="mg-mt-1 mg-text-sm mg-text-gray-500">{helperText}</p>
      )}

      {error && (
        <p className="mg-mt-1 mg-text-sm mg-text-red-600">{error}</p>
      )}
    </div>
  );
};

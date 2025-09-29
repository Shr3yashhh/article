import React, { type InputHTMLAttributes } from "react";

const Input: React.FC<InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  title,
  ...props
}) => {
  return (
    <div>
      {title && (
        <label className="mb-1 block text-sm font-medium">{title}</label>
      )}
      <input
        className={`w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 ${
          className || ""
        }`}
        {...props}
      />
    </div>
  );
};

export default Input;

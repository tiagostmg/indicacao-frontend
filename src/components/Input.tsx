import { motion, AnimatePresence } from "framer-motion";
import React from "react";

interface InputProps {
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  hasError?: boolean;
  errorMessage?: string;
}

export function Input({
  placeholder,
  type = "text",
  value,
  onChange,
  hasError = false,
  errorMessage,
}: InputProps) {
  return (
    <div className="relative w-80 mt-6">
      <input
        type={type}
        className={`w-full border rounded-2xl shadow-sm p-3 focus:outline-none focus:ring-2 transition-all 
          ${
            hasError
              ? "border-red-500 focus:ring-red-400"
              : "border-gray-300 focus:ring-blue-500"
          }`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      <AnimatePresence>
        {hasError && errorMessage && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="absolute left-2 top-full mt-1 text-xs text-red-500 font-medium"
          >
            {errorMessage}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

import React from "react";

const Checkbox = ({
    name,
    label,
    checked,
    onChange,
    disabled = false,
    className = "",
}) => {
    return (
        <label
            className={`flex items-center gap-2.5 group w-fit ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${className}`}
        >
            <div className="relative">
                <input
                    type="checkbox"
                    name={name}
                    checked={!!checked}
                    onChange={onChange}
                    disabled={disabled}
                    className="sr-only peer"
                />
                <div
                    className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${
                        checked
                            ? "bg-primary-600 border-primary-600"
                            : "bg-base-0 border-border-300 group-hover:border-primary-600/50 peer-focus:ring-2 peer-focus:ring-primary-500/20"
                    }`}
                >
                    {checked && (
                        <svg
                            className="w-4 h-4 text-white animate-in zoom-in duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    )}
                </div>
            </div>
            {label && (
                <span className="text-text-700 text-sm font-medium leading-relaxed select-none">
                    {label}
                </span>
            )}
        </label>
    );
};

export default Checkbox;

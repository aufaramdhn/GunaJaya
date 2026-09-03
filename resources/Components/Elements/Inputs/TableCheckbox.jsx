import React from "react";

export default function TableCheckbox({
    checked,
    onChange,
    onClick,
    indeterminate = false,
    disabled = false,
    title,
}) {
    return (
        <label
            title={title}
            className={`relative flex items-center justify-center w-fit ${
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer group"
            }`}
            onClick={disabled ? (e) => e.preventDefault() : onClick}
        >
            <input
                type="checkbox"
                checked={!!checked}
                onChange={disabled ? undefined : onChange}
                disabled={disabled}
                className="sr-only"
            />
            <div
                className={`w-4 h-4 rounded-[5px] border-[1.5px] flex items-center justify-center transition-all duration-150 ${
                    checked
                        ? "bg-primary-600 border-primary-600 shadow-sm shadow-primary-600/30"
                        : indeterminate
                          ? "bg-primary-50 border-primary-400"
                          : `bg-white border-border-300 ${disabled ? "" : "group-hover:border-primary-400"}`
                }`}
            >
                {checked && !indeterminate && (
                    <svg
                        className="w-2.5 h-2.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3.5}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                )}
                {indeterminate && (
                    <span className="block w-2 h-[2px] rounded-full bg-primary-600" />
                )}
            </div>
        </label>
    );
}

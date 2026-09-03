import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, X } from "lucide-react";

export default function SearchableSelect({
    options = [],
    value,
    onChange,
    placeholder = "Pilih opsi...",
    error,
    name,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const wrapperRef = useRef(null);
    const dropdownRef = useRef(null);
    const searchInputRef = useRef(null);

    const selectedOption = options.find(
        (opt) => opt.value === value || opt.value == value,
    );

    const applyPosition = () => {
        if (!dropdownRef.current || !wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        dropdownRef.current.style.position = "fixed";
        dropdownRef.current.style.top = `${rect.bottom + 6}px`;
        dropdownRef.current.style.left = `${rect.left}px`;
        dropdownRef.current.style.width = `${rect.width}px`;
        dropdownRef.current.style.zIndex = "9999";
    };

    useLayoutEffect(() => {
        if (!isOpen) return;
        applyPosition();
        searchInputRef.current?.focus({ preventScroll: true });
    }, [isOpen]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const insideWrapper = wrapperRef.current?.contains(event.target);
            const insideDropdown = dropdownRef.current?.contains(event.target);
            if (!insideWrapper && !insideDropdown) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("scroll", applyPosition, true);
        window.addEventListener("resize", applyPosition);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("scroll", applyPosition, true);
            window.removeEventListener("resize", applyPosition);
        };
    }, [isOpen]);

    const filteredOptions = options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    const handleSelect = (val) => {
        onChange({ target: { name, value: val } });
        setIsOpen(false);
        setSearchTerm("");
    };

    return (
        <div ref={wrapperRef} className="relative w-full">
            <div
                className={`w-full min-h-11 bg-base-0 border rounded-lg px-4 py-3 text-sm flex justify-between items-center cursor-pointer transition-all ${
                    error
                        ? "border-danger-500"
                        : isOpen
                          ? "border-primary-600 ring-2 ring-primary-500/20"
                          : "border-border-300 hover:border-primary-600/40"
                }`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-2 overflow-hidden pr-2">
                    <span
                        className={`truncate ${selectedOption ? "text-text-900 font-semibold" : "text-text-500"}`}
                    >
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    {selectedOption?.badge && (
                        <span
                            className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${selectedOption.badgeColor || "bg-danger-50 text-danger-700 border border-danger-500/30"}`}
                        >
                            {selectedOption.badge}
                        </span>
                    )}
                </div>
                <ChevronDown
                    size={17}
                    className={`shrink-0 text-text-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </div>

            {isOpen && createPortal(
                <div
                    ref={dropdownRef}
                    style={{ position: "fixed", top: -9999, left: -9999 }}
                    className="bg-base-0 border border-border-200 rounded-lg shadow-xl shadow-border-200/60 overflow-hidden"
                >
                    <div className="flex items-center px-3 border-b border-border-100 bg-base-50/80">
                        <Search size={15} className="text-text-500" />
                        <input
                            ref={searchInputRef}
                            type="text"
                            className="w-full px-2.5 py-2.5 text-sm bg-transparent appearance-none outline-none focus:outline-none text-text-800 placeholder:text-text-500"
                            placeholder="Ketik untuk mencari..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="p-1 hover:bg-base-200 rounded-md transition-colors"
                            >
                                <X size={15} className="text-text-600" />
                            </button>
                        )}
                    </div>

                    <div className="max-h-56 overflow-y-auto">
                        {filteredOptions.length === 0 ? (
                            <div className="px-4 py-4 text-sm text-text-600 text-center flex flex-col items-center justify-center gap-1">
                                <Search size={20} className="text-text-400 mb-1" />
                                Tidak ada data ditemukan.
                            </div>
                        ) : (
                            filteredOptions.map((opt) => (
                                <div
                                    key={opt.value}
                                    onClick={() => handleSelect(opt.value)}
                                    className={`px-4 py-2.5 text-sm cursor-pointer border-l-2 transition-colors flex items-center justify-between min-w-0 select-none gap-2 ${
                                        selectedOption?.value === opt.value
                                            ? "border-primary-600 bg-primary-50 font-bold text-primary-700"
                                            : "border-transparent text-text-700 hover:bg-base-50 hover:text-text-900"
                                    }`}
                                >
                                    <div className="flex flex-col min-w-0 flex-1">
                                        <span className="truncate font-semibold">
                                            {opt.label}
                                        </span>
                                        {opt.sublabel && (
                                            <span className="truncate text-[11px] text-text-400 font-normal mt-0.5">
                                                {opt.sublabel}
                                            </span>
                                        )}
                                    </div>
                                    {opt.badge && (
                                        <span
                                            className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${opt.badgeColor || "bg-danger-50 text-danger-700 border border-danger-500/30"}`}
                                        >
                                            {opt.badge}
                                        </span>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}

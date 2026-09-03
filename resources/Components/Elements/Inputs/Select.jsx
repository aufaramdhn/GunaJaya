import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, X } from "lucide-react";

const Select = ({
    name,
    value,
    onChange,
    options = [],
    disabled = false,
    placeholder = "Pilih Opsi",
    placeholderDisabled = true,
    searchable = false,
    error,
    className = "",
    id,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownStyle, setDropdownStyle] = useState({});
    const [searchTerm, setSearchTerm] = useState("");
    const wrapperRef = useRef(null);
    const dropdownRef = useRef(null);
    const searchInputRef = useRef(null);

    const selectedOption = options.find(
        (opt) => opt.value === value || opt.value == value,
    );

    const filteredOptions = searchable
        ? options.filter((opt) =>
              opt.label.toLowerCase().includes(searchTerm.toLowerCase()),
          )
        : options;

    const computeDropdownStyle = () => {
        if (!wrapperRef.current) return {};
        const rect = wrapperRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const dropdownMaxH = 260;
        const goUp = spaceBelow < dropdownMaxH + 8 && rect.top > dropdownMaxH;
        return {
            position: "fixed",
            left: rect.left,
            width: rect.width,
            zIndex: 9999,
            ...(goUp
                ? { bottom: window.innerHeight - rect.top + 6 }
                : { top: rect.bottom + 6 }),
        };
    };

    const handleToggle = () => {
        if (!isOpen) setDropdownStyle(computeDropdownStyle());
        setIsOpen((prev) => !prev);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            const inWrapper =
                wrapperRef.current && wrapperRef.current.contains(event.target);
            const inDropdown =
                dropdownRef.current && dropdownRef.current.contains(event.target);
            if (!inWrapper && !inDropdown) setIsOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && searchable && searchInputRef.current) {
            setTimeout(() => searchInputRef.current?.focus(), 50);
        }
        if (!isOpen) setSearchTerm("");
    }, [isOpen, searchable]);

    const handleSelect = (val) => {
        onChange({ target: { name, value: val } });
        setIsOpen(false);
        setSearchTerm("");
    };

    return (
        <div ref={wrapperRef} className="relative w-full">
            <button
                id={id}
                type="button"
                disabled={disabled}
                onClick={handleToggle}
                className={`
                    w-full min-h-11 rounded-lg border px-4 py-3 text-left text-sm font-medium leading-relaxed outline-none transition-all duration-150
                    flex items-center justify-between gap-3
                    ${
                        disabled
                            ? "bg-base-100 border-border-200 text-text-600 cursor-not-allowed"
                            : error
                              ? "bg-base-0 border-danger-500 text-text-900 focus:border-danger-700 focus:ring-2 focus:ring-danger-500/20 shadow-sm shadow-danger-500/10"
                              : isOpen
                                ? "bg-base-0 border-primary-600 text-text-900 ring-2 ring-primary-500/20 shadow-sm"
                                : "bg-base-0 border-border-300 text-text-900 hover:border-primary-600/40"
                    }
                    ${className}
                `}
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    <span
                        className={`truncate ${
                            selectedOption ? "text-text-900 font-semibold" : "text-text-500"
                        }`}
                    >
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    {selectedOption?.badge && (
                        <span
                            className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                selectedOption.badgeColor || "bg-danger-50 text-danger-700 border border-danger-500/20"
                            }`}
                        >
                            {selectedOption.badge}
                        </span>
                    )}
                </div>
                <ChevronDown
                    size={17}
                    className={`shrink-0 text-text-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && !disabled && createPortal(
                <div
                    ref={dropdownRef}
                    style={dropdownStyle}
                    className="bg-base-0 border border-border-200 rounded-xl shadow-xl shadow-border-200/60 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                >
                    {searchable && (
                        <div className="flex items-center px-3 border-b border-border-100 bg-base-50/50 sticky top-0 z-10">
                            <Search size={14} className="text-text-400 shrink-0" />
                            <input
                                ref={searchInputRef}
                                type="text"
                                className="w-full px-2.5 py-2.5 text-sm bg-transparent appearance-none truncate outline-none text-text-800 placeholder:text-text-500"
                                placeholder="Cari..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSearchTerm("");
                                    }}
                                    className="p-1 hover:bg-base-200 rounded-md transition-colors"
                                >
                                    <X size={14} className="text-text-500" />
                                </button>
                            )}
                        </div>
                    )}

                    <div className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
                        {!placeholderDisabled && !searchTerm && (
                            <button
                                type="button"
                                onClick={() => handleSelect("")}
                                className="w-full px-4 py-3 text-left text-sm text-text-500 hover:bg-base-50 hover:text-text-900 transition-colors"
                            >
                                {placeholder}
                            </button>
                        )}

                        {filteredOptions.length === 0 ? (
                            <div className="px-4 py-6 text-sm text-text-500 text-center flex flex-col items-center gap-2">
                                <Search size={20} className="text-text-300" />
                                <span>Tidak ada data ditemukan</span>
                            </div>
                        ) : (
                            filteredOptions.map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => handleSelect(opt.value)}
                                    className={`w-full px-4 py-3 text-left text-sm transition-all flex items-center justify-between gap-3 ${
                                        selectedOption?.value === opt.value
                                            ? "bg-primary-50 text-primary-700 font-bold"
                                            : "text-text-700 hover:bg-base-50 hover:text-text-900"
                                    }`}
                                >
                                    <div className="flex items-center gap-2 overflow-hidden">
                                        <span className="truncate">{opt.label}</span>
                                        {opt.badge && (
                                            <span
                                                className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                                    opt.badgeColor || "bg-danger-50 text-danger-700 border border-danger-500/20"
                                                }`}
                                            >
                                                {opt.badge}
                                            </span>
                                        )}
                                    </div>
                                    {selectedOption?.value === opt.value && (
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary-600 shrink-0" />
                                    )}
                                </button>
                            ))
                        )}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default Select;

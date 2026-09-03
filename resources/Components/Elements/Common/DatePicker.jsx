import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function sameDay(a, b) {
    if (!a || !b) return false;
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

function toLocalISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function parseDate(str) {
    if (!str) return null;
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : startOfDay(d);
}

function formatDisplay(date) {
    return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(date);
}

export default function DatePicker({
    value,
    onChange,
    minDate,
    maxDate,
    placeholder = "Pilih tanggal",
    disabled = false,
    className = "",
}) {
    const today = startOfDay(new Date());
    const selected = parseDate(value);
    const effectiveMax = maxDate ? startOfDay(maxDate) : today;
    const effectiveMin = minDate ? startOfDay(minDate) : null;
    const refDate = selected ?? effectiveMax;

    const [isOpen, setIsOpen] = useState(false);
    const [dropdownStyle, setDropdownStyle] = useState({});
    const [viewYear, setViewYear] = useState(refDate.getFullYear());
    const [viewMonth, setViewMonth] = useState(refDate.getMonth());

    const wrapperRef = useRef(null);
    const dropdownRef = useRef(null);

    const computeDropdownStyle = () => {
        if (!wrapperRef.current) return {};
        const rect = wrapperRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const dropdownMaxH = 340;
        const dropdownWidth = Math.max(rect.width, 288);
        const goUp = spaceBelow < dropdownMaxH + 8 && rect.top > dropdownMaxH;
        const overflowsRight = rect.left + dropdownWidth > window.innerWidth - 8;
        return {
            position: "fixed",
            zIndex: 9999,
            width: dropdownWidth,
            ...(overflowsRight
                ? { right: window.innerWidth - rect.right }
                : { left: rect.left }),
            ...(goUp
                ? { bottom: window.innerHeight - rect.top + 6 }
                : { top: rect.bottom + 6 }),
        };
    };

    const handleToggle = () => {
        if (disabled) return;
        if (!isOpen) {
            setDropdownStyle(computeDropdownStyle());
            const ref = selected ?? effectiveMax;
            setViewYear(ref.getFullYear());
            setViewMonth(ref.getMonth());
        }
        setIsOpen((v) => !v);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            const inWrapper = wrapperRef.current && wrapperRef.current.contains(event.target);
            const inDropdown = dropdownRef.current && dropdownRef.current.contains(event.target);
            if (!inWrapper && !inDropdown) setIsOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const prevMonth = () => {
        if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
        else setViewMonth((m) => m - 1);
    };
    const nextMonth = () => {
        if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
        else setViewMonth((m) => m + 1);
    };

    const handleDayClick = (raw, isDisabled) => {
        if (isDisabled) return;
        onChange(toLocalISO(startOfDay(raw)));
        setIsOpen(false);
    };

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));
    while (cells.length % 7 !== 0) cells.push(null);

    return (
        <div ref={wrapperRef} className="relative w-full">
            <button
                type="button"
                disabled={disabled}
                onClick={handleToggle}
                className={`
                    w-full min-h-11 rounded-lg border px-4 py-3 text-left text-sm font-medium leading-relaxed outline-none transition-all duration-150
                    flex items-center justify-between gap-3
                    ${
                        disabled
                            ? "bg-base-100 border-border-200 text-text-600 cursor-not-allowed"
                            : isOpen
                              ? "bg-base-0 border-primary-600 text-text-900 ring-2 ring-primary-500/20 shadow-sm"
                              : "bg-base-0 border-border-300 text-text-900 hover:border-primary-600/40"
                    }
                    ${className}
                `}
            >
                <span className={`truncate ${selected ? "text-text-900 font-semibold" : "text-text-500"}`}>
                    {selected ? formatDisplay(selected) : placeholder}
                </span>
                <ChevronDown
                    size={17}
                    className={`shrink-0 text-text-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && !disabled && createPortal(
                <div
                    ref={dropdownRef}
                    style={dropdownStyle}
                    className="bg-base-0 border border-border-200 rounded-2xl shadow-xl p-4 select-none animate-in fade-in zoom-in-95 duration-200"
                >
                    {/* Month navigation */}
                    <div className="flex items-center justify-between mb-3">
                        <button
                            type="button"
                            onClick={prevMonth}
                            className="p-1.5 rounded-lg hover:bg-base-100 text-text-500 hover:text-text-800 transition-colors"
                        >
                            <ChevronLeft size={15} />
                        </button>
                        <span className="text-sm font-semibold text-text-800">
                            {MONTHS[viewMonth]} {viewYear}
                        </span>
                        <button
                            type="button"
                            onClick={nextMonth}
                            className="p-1.5 rounded-lg hover:bg-base-100 text-text-500 hover:text-text-800 transition-colors"
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>

                    {/* Day labels */}
                    <div className="grid grid-cols-7 mb-1">
                        {DAYS.map((d) => (
                            <div
                                key={d}
                                className="text-center text-[10px] font-semibold text-text-400 py-1 uppercase tracking-wide"
                            >
                                {d}
                            </div>
                        ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="grid grid-cols-7">
                        {cells.map((day, i) => {
                            if (!day) return <div key={`blank-${i}`} className="h-9" />;

                            const d = startOfDay(day);
                            const isSelected = sameDay(d, selected);
                            const isToday = sameDay(d, today);
                            const isDisabled = d > effectiveMax || (effectiveMin && d < effectiveMin);

                            return (
                                <div key={`day-${viewYear}-${viewMonth}-${day.getDate()}`} className="h-9 flex items-center justify-center">
                                    <button
                                        type="button"
                                        disabled={isDisabled}
                                        onClick={() => handleDayClick(day, isDisabled)}
                                        className={[
                                            "relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors",
                                            isSelected
                                                ? "bg-primary-600 text-white"
                                                : isToday
                                                  ? "text-primary-600 font-bold hover:bg-primary-50"
                                                  : isDisabled
                                                    ? "text-text-300 cursor-not-allowed"
                                                    : "text-text-700 hover:bg-base-100",
                                        ].join(" ")}
                                    >
                                        {day.getDate()}
                                        {isToday && !isSelected && (
                                            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-400" />
                                        )}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}

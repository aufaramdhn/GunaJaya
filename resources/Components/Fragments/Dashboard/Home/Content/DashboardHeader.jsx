import { useState } from "react";
import { router } from "@inertiajs/react";
import { RotateCcw } from "lucide-react";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import DatePicker from "@/Components/Elements/Common/DatePicker";
import Select from "@/Components/Elements/Inputs/Select";
import Button from "@/Components/Elements/Buttons/Button";

const PERIODS = [
    { value: "today",      label: "Hari ini" },
    { value: "yesterday",  label: "Kemarin" },
    { value: "7days",      label: "7 Hari Terakhir" },
    { value: "30days",     label: "30 Hari Terakhir" },
    { value: "90days",     label: "90 Hari Terakhir" },
    { value: "this_month", label: "Bulan Ini" },
    { value: "last_month", label: "Bulan Lalu" },
];

const todayLabel = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
}).format(new Date());

export default function DashboardHeader() {
    const { greeting, name, period, startDate, endDate } = useDashboard();

    const [active, setActive] = useState(period);
    const [customRange, setCustomRange] = useState({
        startDate: startDate ?? null,
        endDate: endDate ?? null,
    });

    const handlePeriod = (key) => {
        setActive(key);
        setCustomRange({ startDate: null, endDate: null });
        router.get(
            "/dashboard",
            { period: key },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const applyCustom = (s, e) => {
        setActive("custom");
        router.get(
            "/dashboard",
            { period: "custom", start_date: s, end_date: e },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const handleStartChange = (iso) => {
        const nextEnd = customRange.endDate && customRange.endDate >= iso ? customRange.endDate : null;
        setCustomRange({ startDate: iso, endDate: nextEnd });
        if (nextEnd) applyCustom(iso, nextEnd);
    };

    const handleEndChange = (iso) => {
        setCustomRange((prev) => ({ ...prev, endDate: iso }));
        if (customRange.startDate && customRange.startDate <= iso) {
            applyCustom(customRange.startDate, iso);
        }
    };

    const periodOptions = active === "custom"
        ? [...PERIODS, { value: "custom", label: "Kustom" }]
        : PERIODS;

    const hasActiveFilter = active !== "today";

    const handleReset = () => {
        setActive("today");
        setCustomRange({ startDate: null, endDate: null });
        router.get(
            "/dashboard",
            { period: "today" },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const FilterLabel = ({ children }) => (
        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
            {children}
        </p>
    );

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-xl font-bold text-text-900 tracking-tight">
                    {greeting}, {name}
                </h1>
                <p className="text-text-400 text-sm mt-1">
                    Ringkasan operasional · {todayLabel}
                </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-end gap-3 self-stretch sm:self-auto w-full sm:w-auto">
                {/* Period preset dropdown */}
                <div className="w-full sm:w-44">
                    <FilterLabel>Periode</FilterLabel>
                    <Select
                        name="period"
                        value={active}
                        onChange={(e) => handlePeriod(e.target.value)}
                        options={periodOptions}
                        placeholderDisabled
                    />
                </div>

                {/* Tanggal Mulai */}
                <div className="w-full sm:w-40">
                    <FilterLabel>Tanggal Mulai</FilterLabel>
                    <DatePicker value={customRange.startDate} onChange={handleStartChange} />
                </div>

                {/* Tanggal Akhir */}
                <div className="w-full sm:w-40">
                    <FilterLabel>Tanggal Akhir</FilterLabel>
                    <DatePicker
                        value={customRange.endDate}
                        onChange={handleEndChange}
                        minDate={customRange.startDate ? new Date(customRange.startDate) : undefined}
                    />
                </div>

                {hasActiveFilter && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleReset}
                        className="h-10.5"
                    >
                        <RotateCcw size={14} /> Reset
                    </Button>
                )}
            </div>
        </div>
    );
}

import React, { useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { useTransaction } from "@/Hooks/Dashboard/Transaction/useTransaction";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import Button from "@/Components/Elements/Buttons/Button";
import Card from "@/Components/Elements/Common/Card";
import DatePicker from "@/Components/Elements/Common/DatePicker";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";

const PERIODS = [
    { value: "today",      label: "Hari ini" },
    { value: "yesterday",  label: "Kemarin" },
    { value: "7days",      label: "7 Hari Terakhir" },
    { value: "30days",     label: "30 Hari Terakhir" },
    { value: "90days",     label: "90 Hari Terakhir" },
    { value: "this_month", label: "Bulan Ini" },
    { value: "last_month", label: "Bulan Lalu" },
];

const Label = ({ children }) => (
    <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
        {children}
    </p>
);

export default function TransactionFilter() {
    useSearchShortcut("transaction-search-input");

    const {
        period, handlePeriod,
        startDate, endDate, handleCustomPeriod,
        method, handleMethod,
        cashier, handleCashier,
        search, handleSearch,
        sort, handleSort,
        cashiers, resetFilters, hasActiveFilter,
    } = useTransaction();

    const [draftStart, setDraftStart] = useState(startDate);
    const [draftEnd, setDraftEnd] = useState(endDate);

    useEffect(() => {
        setDraftStart(startDate);
        setDraftEnd(endDate);
    }, [startDate, endDate]);

    const handleStartChange = (iso) => {
        setDraftStart(iso);
        const nextEnd = draftEnd && draftEnd >= iso ? draftEnd : null;
        setDraftEnd(nextEnd);
        if (nextEnd) handleCustomPeriod(iso, nextEnd);
    };

    const handleEndChange = (iso) => {
        setDraftEnd(iso);
        if (draftStart && draftStart <= iso) handleCustomPeriod(draftStart, iso);
    };

    const periodOptions = period === "custom"
        ? [...PERIODS, { value: "custom", label: "Kustom" }]
        : PERIODS;

    return (
        <Card className="border-border-200">
            <Card.Body className="px-4 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">

                    {/* Search */}
                    <div className="w-full sm:w-72">
                        <Label>Cari (No. Nota / Pelanggan)</Label>
                        <Input
                            name="transaction-search-input"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Cari nota atau nama pelanggan..."
                            className="pr-28"
                            suffix={<SearchShortcutBadge />}
                        />
                    </div>

                    {/* Period */}
                    <div className="w-full sm:w-44">
                        <Label>Periode</Label>
                        <Select
                            name="period"
                            value={period}
                            onChange={(e) => handlePeriod(e.target.value)}
                            options={periodOptions}
                            placeholderDisabled
                        />
                    </div>

                    {/* Tanggal Mulai */}
                    <div className="w-full sm:w-44">
                        <Label>Tanggal Mulai</Label>
                        <DatePicker value={draftStart} onChange={handleStartChange} />
                    </div>

                    {/* Tanggal Akhir */}
                    <div className="w-full sm:w-44">
                        <Label>Tanggal Akhir</Label>
                        <DatePicker
                            value={draftEnd}
                            onChange={handleEndChange}
                            minDate={draftStart ? new Date(draftStart) : undefined}
                        />
                    </div>

                    {/* Method */}
                    <div className="w-full sm:w-40">
                        <Label>Metode</Label>
                        <Select
                            name="method"
                            value={method}
                            onChange={(e) => handleMethod(e.target.value)}
                            options={[
                                { value: "cash",     label: "Tunai" },
                                { value: "transfer", label: "Transfer" },
                                { value: "kasbon",   label: "Kasbon" },
                            ]}
                            placeholder="Semua Metode"
                            placeholderDisabled={false}
                        />
                    </div>

                    {/* Cashier */}
                    <div className="w-full sm:w-48">
                        <Label>Kasir</Label>
                        <Select
                            name="cashier"
                            value={cashier}
                            onChange={(e) => handleCashier(e.target.value)}
                            searchable
                            options={(cashiers ?? []).map((c) => ({
                                value: String(c.id),
                                label: c.name,
                            }))}
                            placeholder="Semua Kasir"
                            placeholderDisabled={false}
                        />
                    </div>

                    {/* Sort */}
                    <div className="w-full sm:w-44">
                        <Label>Urutkan</Label>
                        <Select
                            name="sort"
                            value={sort}
                            onChange={(e) => handleSort(e.target.value)}
                            options={[
                                { value: "newest",      label: "Terbaru" },
                                { value: "oldest",      label: "Terlama" },
                                { value: "amount_desc", label: "Nominal Tertinggi" },
                            ]}
                            placeholderDisabled
                        />
                    </div>

                    {hasActiveFilter && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={resetFilters}
                            className="h-10.5 lg:ml-auto"
                        >
                            <RotateCcw size={14} /> Reset
                        </Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}

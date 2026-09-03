import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { useCustomer } from "@/Hooks/Dashboard/Customer/useCustomer";
import Button from "@/Components/Elements/Buttons/Button";
import Card from "@/Components/Elements/Common/Card";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";

export default function CustomerFilter() {
    useSearchShortcut("customer-search-input");

    const {
        search,
        handleSearch,
        debtStatus,
        handleFilterDebt,
        resetFilters,
        sort,
        handleSort,
    } = useCustomer();

    return (
        <Card className="border-border-200">
            <Card.Body className="px-4 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
                    <div className="w-full sm:w-72">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Pencarian Pelanggan
                        </p>
                        <Input
                            name="customer-search-input"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Cari nama atau no HP..."
                            className="pr-28"
                            suffix={<SearchShortcutBadge />}
                        />
                    </div>

                    <div className="w-full sm:w-48">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Status Piutang
                        </p>
                        <Select
                            name="debt_status"
                            value={debtStatus}
                            onChange={(e) => handleFilterDebt(e.target.value)}
                            options={[
                                { value: "has_debt", label: "Belum Lunas (Berjalan)" },
                                { value: "no_debt", label: "Lunas / Bersih" },
                            ]}
                            placeholder="Semua Status"
                            placeholderDisabled={false}
                        />
                    </div>

                    <div className="w-full sm:w-64">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Urutkan
                        </p>
                        <Select
                            name="sort"
                            value={sort}
                            onChange={(e) => handleSort(e.target.value)}
                            options={[
                                { value: "newest", label: "Terbaru" },
                                { value: "name_asc", label: "Nama A-Z" },
                                { value: "name_desc", label: "Nama Z-A" },
                                { value: "debt_desc", label: "Piutang Terbanyak" },
                                { value: "debt_asc", label: "Piutang Terkecil" },
                            ]}
                            placeholderDisabled={false}
                        />
                    </div>

                    {search || debtStatus || sort !== "newest" ? (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={resetFilters}
                            className="h-10.5 lg:ml-auto"
                        >
                            <RotateCcw size={14} /> Reset
                        </Button>
                    ) : null}
                </div>
            </Card.Body>
        </Card>
    );
}

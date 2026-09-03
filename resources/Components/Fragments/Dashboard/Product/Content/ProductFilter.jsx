import React from "react";
import { RotateCcw, Search } from "lucide-react";
import { usePage } from "@inertiajs/react";
import { useProduct } from "@/Hooks/Dashboard/Product/useProduct";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import Button from "@/Components/Elements/Buttons/Button";
import Card from "@/Components/Elements/Common/Card";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";

export default function ProductFilter() {
    useSearchShortcut("product-search-input");

    const {
        search,
        handleSearch,
        category,
        handleFilterCategory,
        sort,
        handleSort,
        resetFilters,
    } = useProduct();
    const { categories } = usePage().props;

    return (
        <Card className="border-border-200">
            <Card.Body className="px-4 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
                    <div className="w-full sm:w-72">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Pencarian Barang
                        </p>
                        <Input
                            name="product-search-input"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Cari nama barang..."
                            className="pr-28"
                            suffix={<SearchShortcutBadge />}
                        />
                    </div>

                    <div className="w-full sm:w-52">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Kategori
                        </p>
                        <Select
                            name="category"
                            value={category}
                            onChange={(e) =>
                                handleFilterCategory(e.target.value)
                            }
                            options={(categories ?? []).map((cat) => ({
                                value: cat.id,
                                label: cat.name,
                            }))}
                            placeholder="Semua Kategori"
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
                                {
                                    value: "sell_price_asc",
                                    label: "Harga Jual Termurah",
                                },
                                {
                                    value: "sell_price_desc",
                                    label: "Harga Jual Termahal",
                                },
                                {
                                    value: "buy_price_asc",
                                    label: "Harga Beli Termurah",
                                },
                                {
                                    value: "buy_price_desc",
                                    label: "Harga Beli Termahal",
                                },
                                {
                                    value: "available_desc",
                                    label: "Status Tersedia Dulu",
                                },
                                {
                                    value: "available_asc",
                                    label: "Status Tidak Tersedia Dulu",
                                },
                            ]}
                            placeholderDisabled={false}
                        />
                    </div>

                    {search || category || sort !== "newest" ? (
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

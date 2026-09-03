import { useState, useMemo } from "react";
import { Plus, ChevronDown } from "lucide-react";
import Button from "@/Components/Elements/Buttons/Button";
import PosSearch from "@/Components/Fragments/Pos/Content/PosSearch";
import PosProductGrid from "@/Components/Fragments/Pos/Content/PosProductGrid";
import PosProductCard from "@/Components/Fragments/Pos/Content/PosProductCard";

export default function PosLeftPanel({
    items,
    cart,
    search,
    onSearch,
    onClear,
    onAddToCart,
    onQuickAdd,
    isLoading,
}) {
    const [showHabis, setShowHabis] = useState(false);

    const { tersedia, habis } = useMemo(() => ({
        tersedia: items?.filter((i) => i.is_available ?? true) ?? [],
        habis: items?.filter((i) => !(i.is_available ?? true)) ?? [],
    }), [items]);

    return (
        <div className="flex-1 flex flex-col min-h-0">
            <div className="flex flex-col sm:flex-row gap-2 mb-3">
                <div className="flex-1">
                    <PosSearch
                        search={search}
                        onSearch={onSearch}
                        onClear={onClear}
                    />
                </div>
                <Button onClick={onQuickAdd} className="w-full sm:w-auto">
                    <Plus size={15} />
                    Barang Baru
                </Button>
            </div>

            <PosProductGrid
                items={tersedia}
                cart={cart}
                search={search}
                onAddToCart={onAddToCart}
                isLoading={isLoading}
            />

            {habis.length > 0 && (
                <div className="mt-3 border border-border-200 rounded-xl overflow-hidden">
                    <button
                        type="button"
                        onClick={() => setShowHabis((v) => !v)}
                        className="w-full flex items-center justify-between px-4 py-3 bg-base-50 hover:bg-base-100 transition-colors text-left"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-text-700">
                                Stok Habis
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-danger-50 text-danger-700 text-[11px] font-bold">
                                {habis.length} barang
                            </span>
                        </div>
                        <ChevronDown
                            size={16}
                            className={`text-text-400 transition-transform ${showHabis ? "rotate-180" : ""}`}
                        />
                    </button>

                    {showHabis && (
                        <div className="p-3 border-t border-border-100 bg-base-0 max-h-[520px] overflow-y-auto">
                            <div className="grid grid-cols-2 md:grid-cols-3 min-[1200px]:grid-cols-4 xl:grid-cols-5 gap-3">
                                {habis.map((item) => (
                                    <PosProductCard
                                        key={item.id}
                                        item={item}
                                        onAdd={onAddToCart}
                                        selectedQty={cart?.find((c) => c.id === item.id)?.qty ?? 0}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

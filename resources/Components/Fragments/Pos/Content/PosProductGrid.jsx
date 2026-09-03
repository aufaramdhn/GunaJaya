import React from "react";
import { Search } from "lucide-react";
import PosProductCard from "@/Components/Fragments/Pos/Content/PosProductCard";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function PosProductCardSkeleton() {
    return (
        <div className="h-60 rounded-xl border border-border-100 bg-base-0 p-3 flex flex-col">
            <Skeleton className="w-full h-32 mb-2.5" />
            <Skeleton className="h-3.5 w-4/5 mb-1.5" />
            <Skeleton className="h-3 w-2/5 mb-2" />
            <div className="flex items-center justify-between mt-auto">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-5 w-14 rounded-full" />
            </div>
        </div>
    );
}

export default function PosProductGrid({ items, cart, search, onAddToCart, isLoading }) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 min-[1200px]:grid-cols-4 xl:grid-cols-5 gap-3 overflow-y-auto flex-1 content-start pr-1 pt-4">
                {Array.from({ length: 10 }).map((_, i) => (
                    <PosProductCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (!items?.length) {
        return (
            <div className="flex flex-col items-center justify-center flex-1 text-slate-300 py-16">
                <Search size={32} className="mb-2" />
                <p className="text-sm">
                    {search ? "Barang tidak ditemukan" : "Ketik nama barang untuk mencari"}
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 min-[1200px]:grid-cols-4 xl:grid-cols-5 gap-3 overflow-y-auto flex-1 content-start pr-1 pt-4">
            {items.map((item) => {
                const selectedQty = cart?.find((c) => c.id === item.id)?.qty ?? 0;
                return (
                    <PosProductCard
                        key={item.id}
                        item={item}
                        onAdd={onAddToCart}
                        selectedQty={selectedQty}
                    />
                );
            })}
        </div>
    );
}

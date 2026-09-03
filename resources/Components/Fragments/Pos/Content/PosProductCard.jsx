import React from "react";
import Card from "@/Components/Elements/Common/Card";
import { formatCurrency } from "@/Utils/formatters";
import CategoryIcon from "@/Components/Elements/Common/CategoryIcon";

const resolveImageUrl = (url) => {
    if (!url) return null;

    if (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("blob:") ||
        url.startsWith("data:")
    ) {
        return url;
    }

    const path = window.location.pathname;
    const marker = path.includes("/pos") ? "/pos" : "/dashboard";
    const basePath = path.includes(marker) ? path.split(marker)[0] : "";

    return `${basePath}${url}`;
};

export default function PosProductCard({ item, onAdd, selectedQty = 0 }) {
    const available = item.is_available ?? true;
    const isSelected = selectedQty > 0;
    const imageSrc = resolveImageUrl(item.image_url || item.image);

    return (
        <Card
            onClick={() => available && onAdd(item)}
            className={`group h-60 transition-all duration-150 flex flex-col ${
                available
                    ? isSelected
                        ? "border-2 border-primary-600 ring-2 ring-primary-600/15 bg-base-50 shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer active:scale-[0.98]"
                        : "hover:border-primary-600/40 hover:shadow-sm cursor-pointer active:scale-[0.98]"
                    : "opacity-50 cursor-not-allowed"
            }`}
        >
            <Card.Body className="p-3 flex flex-col h-full">
                <div className="relative w-full h-32 bg-white rounded-lg mb-2.5 flex items-center justify-center overflow-hidden border border-border-100">
                    {imageSrc ? (
                        <img
                            src={imageSrc}
                            alt={item.name}
                            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                    ) : (
                        <div className="transition-transform duration-500 ease-out group-hover:scale-110">
                            <CategoryIcon category={item.category} size={32} />
                        </div>
                    )}

                    {isSelected && (
                        <div className="absolute top-2 right-2 h-7 min-w-7 px-2 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                            x{selectedQty}
                        </div>
                    )}
                </div>

                <p className="text-text-900 font-semibold text-sm leading-tight line-clamp-2 mb-1">
                    {item.name}
                </p>
                <p className="text-text-500 text-xs mb-2 line-clamp-1">
                    {typeof item.category === "object"
                        ? item.category?.name
                        : (item.category ?? "-")}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-text-900 font-bold text-sm">
                        {formatCurrency(item.sell_price)}
                    </span>
                    <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            available
                                ? "bg-success-50 text-success-700"
                                : "bg-danger-50 text-danger-700"
                        }`}
                    >
                        {available ? "Tersedia" : "Habis"}
                    </span>
                </div>
            </Card.Body>
        </Card>
    );
}

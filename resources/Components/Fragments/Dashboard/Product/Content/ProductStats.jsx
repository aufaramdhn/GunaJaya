import { usePage } from "@inertiajs/react";
import { Package, CheckSquare, XCircle, TrendingUp, Tag } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";
import StatCard from "@/Components/Elements/Common/StatCard";

export default function ProductStats() {
    const { product_stats: s, items, auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    const base = [
        {
            icon: Package,
            label: "Total Barang",
            value: items?.total ?? s?.total ?? "—",
            color: "blue",
        },
        {
            icon: CheckSquare,
            label: "Stok Tersedia",
            value: s?.available ?? "—",
            color: "emerald",
        },
        {
            icon: XCircle,
            label: "Stok Habis",
            value: s?.out_of_stock ?? "—",
            color: "rose",
        },
    ];

    const fourthCard = isAdmin
        ? {
              icon: TrendingUp,
              label: "Rata-rata Laba/Barang",
              value: s?.avg_profit !== undefined ? formatCurrency(Math.round(s.avg_profit)) : "—",
              color: "purple",
          }
        : {
              icon: Tag,
              label: "Rata-rata Harga Jual",
              value: s?.avg_sell_price !== undefined ? formatCurrency(Math.round(s.avg_sell_price)) : "—",
              color: "violet",
          };

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[...base, fourthCard].map((card) => (
                <StatCard key={card.label} {...card} />
            ))}
        </div>
    );
}

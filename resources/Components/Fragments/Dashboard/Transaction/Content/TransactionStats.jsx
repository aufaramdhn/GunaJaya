import React from "react";
import { Receipt, Wallet, TrendingUp, Scale, HandCoins } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";
import StatCard from "@/Components/Elements/Common/StatCard";
import { useTransaction } from "@/Hooks/Dashboard/Transaction/useTransaction";

export default function TransactionStats() {
    const { stats, isAdmin } = useTransaction();

    const count = stats?.count ?? 0;
    const pendapatan = stats?.total_pendapatan;
    const laba = stats?.total_laba;
    const kasbon = stats?.kasbon_count;
    const avg = stats && count > 0 ? Math.round((pendapatan ?? 0) / count) : 0;

    const cards = [
        {
            icon: Receipt,
            label: "Total Transaksi",
            value: stats ? count : "—",
            color: "blue",
        },
        {
            icon: Wallet,
            label: "Total Pendapatan",
            value: pendapatan != null ? formatCurrency(pendapatan) : "—",
            color: "emerald",
        },
        isAdmin
            ? {
                  icon: TrendingUp,
                  label: "Total Laba",
                  value: laba != null ? formatCurrency(laba) : "—",
                  color: "purple",
              }
            : {
                  icon: Scale,
                  label: "Rata-rata / Transaksi",
                  value: stats ? formatCurrency(avg) : "—",
                  color: "purple",
              },
        {
            icon: HandCoins,
            label: "Transaksi Kasbon",
            value: kasbon != null ? kasbon : "—",
            color: "amber",
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {cards.map((card) => (
                <StatCard key={card.label} {...card} />
            ))}
        </div>
    );
}

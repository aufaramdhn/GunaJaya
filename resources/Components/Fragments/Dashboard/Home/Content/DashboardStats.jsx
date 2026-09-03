import {
    Wallet,
    ShoppingCart,
    TrendingUp,
    HandCoins,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import { formatCurrency, formatNumber } from "@/Utils/formatters";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function TrendPct({ value, onDark = false }) {
    if (value == null) return null;
    const up = value >= 0;
    const Icon = up ? ArrowUpRight : ArrowDownRight;
    const color = onDark
        ? up
            ? "text-emerald-300"
            : "text-rose-300"
        : up
          ? "text-success-700"
          : "text-danger-700";
    return (
        <span className={`inline-flex items-center gap-0.5 font-semibold ${color}`}>
            <Icon size={13} strokeWidth={2.5} />
            {Math.abs(value)}%
        </span>
    );
}

function StatTile({ icon: Icon, label, value, delta, hero = false }) {
    return (
        <div
            className={`rounded-xl border p-4 sm:p-5 ${
                hero
                    ? "bg-primary-600 border-primary-600"
                    : "bg-base-0 border-border-200"
            }`}
        >
            <div className="flex items-center justify-between mb-3.5">
                <span
                    className={`text-xs font-medium ${hero ? "text-white/60" : "text-text-400"}`}
                >
                    {label}
                </span>
                <Icon
                    size={16}
                    className={hero ? "text-white/45" : "text-text-300"}
                />
            </div>
            <p
                className={`text-lg sm:text-2xl font-bold tracking-tight tabular-nums leading-none ${
                    hero ? "text-white" : "text-text-900"
                }`}
            >
                {value}
            </p>
            <div
                className={`text-xs mt-2.5 ${hero ? "text-white/55" : "text-text-400"}`}
            >
                {delta}
            </div>
        </div>
    );
}

function StatTileSkeleton({ hero = false }) {
    return (
        <div className={`rounded-xl border p-4 sm:p-5 ${hero ? "bg-primary-600/10 border-primary-200" : "bg-base-0 border-border-200"}`}>
            <div className="flex items-center justify-between mb-3.5">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-4 rounded" />
            </div>
            <Skeleton className="h-7 w-32 mb-2.5" />
            <Skeleton className="h-3 w-24" />
        </div>
    );
}

export default function DashboardStats() {
    const {
        isAdmin,
        isLoading,
        totalPendapatan,
        jumlahTransaksi,
        labaBersih,
        avgPerTransaksi,
        margin,
        trend,
        hutangAktif,
    } = useDashboard();

    const cards = [
        {
            key: "pendapatan",
            hero: true,
            icon: Wallet,
            label: "Pendapatan",
            value: formatCurrency(totalPendapatan),
            delta:
                trend?.pendapatan_pct != null ? (
                    <span>
                        <TrendPct value={trend.pendapatan_pct} onDark /> vs periode lalu
                    </span>
                ) : (
                    "Total periode terpilih"
                ),
        },
        {
            key: "transaksi",
            icon: ShoppingCart,
            label: "Transaksi",
            value: formatNumber(jumlahTransaksi),
            delta: (
                <span>
                    {trend?.transaksi_diff != null && (
                        <>
                            <span
                                className={`font-semibold ${trend.transaksi_diff >= 0 ? "text-success-700" : "text-danger-700"}`}
                            >
                                {trend.transaksi_diff >= 0 ? "+" : ""}
                                {trend.transaksi_diff}
                            </span>{" "}
                            ·{" "}
                        </>
                    )}
                    {avgPerTransaksi > 0
                        ? `${formatCurrency(avgPerTransaksi)}/trx`
                        : "Belum ada transaksi"}
                </span>
            ),
        },
        isAdmin && {
            key: "laba",
            icon: TrendingUp,
            label: "Laba Bersih",
            value: formatCurrency(labaBersih ?? 0),
            delta: margin != null ? `Margin ${margin}%` : "Margin —",
        },
        {
            key: "hutang",
            icon: HandCoins,
            label: "Hutang Aktif",
            value: hutangAktif
                ? formatCurrency(hutangAktif.total_amount ?? 0)
                : "—",
            delta: hutangAktif
                ? `${hutangAktif.customer_count ?? 0} pelanggan · ${hutangAktif.due_soon_count ?? 0} jatuh tempo`
                : "Menunggu data",
        },
    ].filter(Boolean);

    const cols =
        cards.length === 4
            ? "grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-3";

    if (isLoading) {
        const count = isAdmin ? 4 : 3;
        const skeletonCols = count === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3";
        return (
            <div className={`grid gap-3 ${skeletonCols}`}>
                {Array.from({ length: count }).map((_, i) => (
                    <StatTileSkeleton key={i} hero={i === 0} />
                ))}
            </div>
        );
    }

    return (
        <div className={`grid gap-3 ${cols}`}>
            {cards.map(({ key, ...card }) => (
                <StatTile key={key} {...card} />
            ))}
        </div>
    );
}

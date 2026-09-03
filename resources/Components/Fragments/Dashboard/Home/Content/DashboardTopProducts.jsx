import { Trophy, PackageSearch } from "lucide-react";
import { Link } from "@inertiajs/react";
import Card from "@/Components/Elements/Common/Card";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import { formatCurrency, formatNumber } from "@/Utils/formatters";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function TopProductsSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-4 w-28" />
            </Card.Header>
            <ul className="divide-y divide-border-50">
                {Array.from({ length: 5 }).map((_, i) => (
                    <li key={i} className="flex items-center gap-3 px-5 py-3">
                        <Skeleton className="w-4 h-4 rounded shrink-0" />
                        <div className="flex-1 min-w-0">
                            <Skeleton className="h-3.5 w-3/4 mb-1.5" />
                            <Skeleton className="h-3 w-1/3" />
                        </div>
                        <Skeleton className="h-3.5 w-16 shrink-0" />
                    </li>
                ))}
            </ul>
        </Card>
    );
}

export default function DashboardTopProducts() {
    const { produkTerlaris, isLoading } = useDashboard();

    if (isLoading) return <TopProductsSkeleton />;

    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <Trophy size={16} className="text-warning-500" />
                <h2 className="text-sm font-semibold text-text-800 tracking-tight">
                    Produk Terlaris
                </h2>
            </Card.Header>

            {produkTerlaris.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                    <PackageSearch size={22} className="text-text-300" />
                    <p className="text-xs text-text-400">
                        Belum ada data penjualan
                    </p>
                </div>
            ) : (
                <ul className="divide-y divide-border-50">
                    {produkTerlaris.slice(0, 5).map((p, i) => (
                        <li key={p.id ?? i}>
                            <Link
                                href={`/dashboard/products?search=${encodeURIComponent(p.name ?? "")}`}
                                className="flex items-center gap-3 px-5 py-3 hover:bg-base-50 transition-colors group"
                            >
                                <span
                                    className={`w-5 text-sm font-bold tabular-nums shrink-0 ${i === 0 ? "text-primary-600" : "text-text-300"}`}
                                >
                                    {i + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-text-800 truncate group-hover:text-primary-600 transition-colors">
                                        {p.name}
                                    </p>
                                    <p className="text-xs text-text-400 mt-0.5">
                                        {formatNumber(p.qty_sold ?? 0)} terjual
                                    </p>
                                </div>
                                <span className="text-xs font-semibold text-text-700 tabular-nums shrink-0">
                                    {formatCurrency(p.revenue ?? 0)}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </Card>
    );
}

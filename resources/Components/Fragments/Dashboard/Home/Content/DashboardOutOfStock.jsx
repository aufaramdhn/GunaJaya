import { PackageX, CheckCircle2 } from "lucide-react";
import { Link } from "@inertiajs/react";
import Card from "@/Components/Elements/Common/Card";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function OutOfStockSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4 rounded" />
                    <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-5 w-14 rounded-md" />
            </Card.Header>
            <ul className="divide-y divide-border-50">
                {Array.from({ length: 4 }).map((_, i) => (
                    <li key={i} className="flex items-center justify-between gap-3 px-5 py-2.5">
                        <div className="min-w-0 flex-1">
                            <Skeleton className="h-3.5 w-3/4 mb-1.5" />
                            <Skeleton className="h-3 w-1/2" />
                        </div>
                        <Skeleton className="w-1.5 h-1.5 rounded-full shrink-0" />
                    </li>
                ))}
            </ul>
        </Card>
    );
}

export default function DashboardOutOfStock() {
    const { barangTidakTersedia, isLoading } = useDashboard();

    if (isLoading) return <OutOfStockSkeleton />;

    const items = barangTidakTersedia ?? [];

    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-2">
                    <PackageX size={16} className="text-danger-500" />
                    <h2 className="text-sm font-semibold text-text-800 tracking-tight">
                        Stok Habis
                    </h2>
                </div>
                {items.length > 0 && (
                    <span className="bg-danger-50 text-danger-700 text-xs font-bold px-2.5 py-0.5 rounded-md">
                        {items.length} barang
                    </span>
                )}
            </Card.Header>

            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                    <CheckCircle2 size={22} className="text-success-500" />
                    <p className="text-xs text-text-400">Semua barang tersedia</p>
                </div>
            ) : (
                <ul className="divide-y divide-border-50 max-h-72 overflow-y-auto">
                    {items.map((item, i) => (
                        <li key={item.id ?? i}>
                            <Link
                                href={`/dashboard/products?search=${encodeURIComponent(item.name ?? "")}`}
                                className="flex items-center justify-between gap-3 px-5 py-2.5 hover:bg-base-50 transition-colors group"
                            >
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-text-800 truncate group-hover:text-primary-600 transition-colors">
                                        {item.name}
                                    </p>
                                    <p className="text-xs text-text-400">
                                        {item.category?.name ?? "Tanpa kategori"}
                                    </p>
                                </div>
                                <span className="w-1.5 h-1.5 rounded-full bg-danger-500/60 shrink-0" />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </Card>
    );
}

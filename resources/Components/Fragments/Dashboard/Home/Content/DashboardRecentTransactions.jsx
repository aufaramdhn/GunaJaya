import { Receipt } from "lucide-react";
import { Link } from "@inertiajs/react";
import Card from "@/Components/Elements/Common/Card";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import { formatCurrency } from "@/Utils/formatters";
import Skeleton from "@/Components/Elements/Common/Skeleton";

function RecentTransactionsSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-4 w-32" />
            </Card.Header>
            <ul className="divide-y divide-border-50">
                {Array.from({ length: 5 }).map((_, i) => (
                    <li key={i} className="flex items-center justify-between gap-3 px-5 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
                            <div className="min-w-0">
                                <Skeleton className="h-3.5 w-24 mb-1.5" />
                                <Skeleton className="h-3 w-16" />
                            </div>
                        </div>
                        <Skeleton className="h-3.5 w-20 shrink-0" />
                    </li>
                ))}
            </ul>
        </Card>
    );
}

const METHOD_STYLE = {
    cash: { label: "Tunai", className: "text-success-700" },
    transfer: { label: "Transfer", className: "text-primary-600" },
    kasbon: { label: "Kasbon", className: "text-warning-700" },
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
});

function formatTime(value) {
    if (!value) return "";
    const date = new Date(value);
    return isNaN(date.getTime()) ? "" : timeFormatter.format(date);
}

function initials(name) {
    if (!name) return "U";
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
}

export default function DashboardRecentTransactions() {
    const { transaksiTerbaru, isLoading } = useDashboard();

    if (isLoading) return <RecentTransactionsSkeleton />;

    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <Receipt size={16} className="text-text-400" />
                <h2 className="text-sm font-semibold text-text-800 tracking-tight">
                    Transaksi Terbaru
                </h2>
            </Card.Header>

            {transaksiTerbaru.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                    <Receipt size={22} className="text-text-300" />
                    <p className="text-xs text-text-400">
                        Belum ada transaksi
                    </p>
                </div>
            ) : (
                <ul className="divide-y divide-border-50">
                    {transaksiTerbaru.slice(0, 5).map((trx, i) => {
                        const method =
                            METHOD_STYLE[trx.payment_method] ?? {
                                label: trx.payment_method ?? "-",
                                className: "text-text-500",
                            };
                        const name = trx.customer_name || "Umum";

                        return (
                            <li key={trx.id ?? i}>
                                <Link
                                    href={`/dashboard/transactions?period=7d&search=${trx.id}`}
                                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-base-50 transition-colors group"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-8 h-8 rounded-lg bg-base-100 text-text-600 text-xs font-bold flex items-center justify-center shrink-0">
                                            {initials(trx.customer_name)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-text-800 truncate group-hover:text-primary-600 transition-colors">
                                                {name}
                                            </p>
                                            <p className="text-xs text-text-400 mt-0.5">
                                                {formatTime(trx.created_at)}
                                                {formatTime(trx.created_at) && " · "}
                                                <span className={`font-semibold ${method.className}`}>
                                                    {method.label}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-semibold text-text-800 tabular-nums shrink-0">
                                        {formatCurrency(trx.total ?? 0)}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </Card>
    );
}

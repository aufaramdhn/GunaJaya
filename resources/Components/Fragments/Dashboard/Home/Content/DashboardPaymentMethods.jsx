import { CreditCard } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import Skeleton from "@/Components/Elements/Common/Skeleton";

const SEGMENTS = [
    { key: "cash", label: "Tunai", color: "var(--color-primary-600)" },
    { key: "transfer", label: "Transfer", color: "var(--color-primary-400)" },
    { key: "kasbon", label: "Kasbon", color: "var(--color-warning-500)" },
];

function PaymentMethodsSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-4 w-36" />
            </Card.Header>
            <Card.Body className="px-5 py-4">
                <Skeleton className="h-2.5 w-full rounded-full" />
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex items-center gap-2">
                            <Skeleton className="w-2 h-2 rounded-sm" />
                            <Skeleton className="h-3 w-12" />
                            <Skeleton className="h-3 w-7" />
                        </div>
                    ))}
                </div>
            </Card.Body>
        </Card>
    );
}

export default function DashboardPaymentMethods() {
    const { metodePembayaran, isLoading } = useDashboard();

    if (isLoading) return <PaymentMethodsSkeleton />;

    const counts = {
        cash: metodePembayaran?.cash ?? 0,
        transfer: metodePembayaran?.transfer ?? 0,
        kasbon: metodePembayaran?.kasbon ?? 0,
    };
    const total = counts.cash + counts.transfer + counts.kasbon;

    const segments = SEGMENTS.map((s) => ({
        ...s,
        count: counts[s.key],
        pct: total > 0 ? Math.round((counts[s.key] / total) * 100) : 0,
    }));

    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-center gap-2 px-5 py-4">
                <CreditCard size={16} className="text-text-400" />
                <h2 className="text-sm font-semibold text-text-800 tracking-tight">
                    Metode Pembayaran
                </h2>
            </Card.Header>

            <Card.Body className="px-5 py-4">
                {total === 0 ? (
                    <p className="text-xs text-text-400 text-center py-4">
                        Belum ada transaksi pada periode ini
                    </p>
                ) : (
                    <>
                        <div className="flex h-2.5 rounded-full overflow-hidden bg-base-100">
                            {segments.map(
                                (s) =>
                                    s.pct > 0 && (
                                        <div
                                            key={s.key}
                                            style={{
                                                width: `${s.pct}%`,
                                                backgroundColor: s.color,
                                            }}
                                        />
                                    ),
                            )}
                        </div>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                            {segments.map((s) => (
                                <div
                                    key={s.key}
                                    className="flex items-center gap-2"
                                >
                                    <span
                                        className="w-2 h-2 rounded-sm shrink-0"
                                        style={{ backgroundColor: s.color }}
                                    />
                                    <span className="text-xs text-text-500 font-medium">
                                        {s.label}
                                    </span>
                                    <span className="text-xs text-text-800 font-bold tabular-nums">
                                        {s.pct}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </Card.Body>
        </Card>
    );
}

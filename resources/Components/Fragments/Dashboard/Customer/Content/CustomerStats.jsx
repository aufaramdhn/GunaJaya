import { usePage } from "@inertiajs/react";
import { Users, AlertCircle, CheckCircle2, Wallet } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";
import StatCard from "@/Components/Elements/Common/StatCard";

export default function CustomerStats() {
    const { customer_stats: s, customers } = usePage().props;

    const cards = [
        {
            icon: Users,
            label: "Total Pelanggan",
            value: customers?.total ?? s?.total ?? "—",
            color: "blue",
        },
        {
            icon: AlertCircle,
            label: "Pelanggan Berhutang",
            value: s?.with_debt ?? "—",
            color: "amber",
        },
        {
            icon: CheckCircle2,
            label: "Pelanggan Lunas",
            value: s?.without_debt ?? "—",
            color: "emerald",
        },
        {
            icon: Wallet,
            label: "Total Hutang Aktif",
            value: s?.total_unpaid !== undefined ? formatCurrency(s.total_unpaid) : "—",
            color: "rose",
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

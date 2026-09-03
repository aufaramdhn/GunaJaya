import { useState, useEffect } from "react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { BarChart2, TrendingUp } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import { useDashboard } from "@/Hooks/Dashboard/Home/useDashboard";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import { formatCurrency } from "@/Utils/formatters";

const AXIS_TICK = { fontSize: 11, fill: "var(--color-text-400)" };
const GRID_STROKE = "var(--color-border-50)";

function useIsMobile(breakpoint = 640) {
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== "undefined" && window.innerWidth < breakpoint,
    );

    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
        const handler = (e) => setIsMobile(e.matches);
        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, [breakpoint]);

    return isMobile;
}

// Di mobile, label "Min 19 Jul" numpuk di 7 bar sempit — persingkat jadi "19/Jul".
function shortenLabel(label) {
    const match = label.match(/(\d+)\s+([A-Za-z]+)/);
    return match ? `${match[1]}/${match[2]}` : label;
}

function toMobileLabels(data, isMobile) {
    return isMobile ? data.map((d) => ({ ...d, tanggal: shortenLabel(d.tanggal) })) : data;
}

const getXInterval = (len) => {
    if (len <= 7)  return 0;
    if (len <= 14) return 1;
    return Math.ceil(len / 7) - 1;
};

const getSingleDot = (len, color) =>
    len <= 1 ? { r: 5, fill: color, fillOpacity: 1, stroke: "white", strokeWidth: 2 } : false;

const PERIOD_LABELS = {
    today:      "Hari ini",
    yesterday:  "Kemarin",
    "7days":    "7 hari terakhir",
    "30days":   "30 hari terakhir",
    "90days":   "90 hari terakhir",
    this_month: "Bulan ini",
    last_month: "Bulan lalu",
};

function formatShortDate(isoStr) {
    if (!isoStr) return null;
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(d);
}

function getPeriodLabel(period, startDate, endDate) {
    if (period === "custom" && startDate && endDate) {
        return `${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
    }
    return PERIOD_LABELS[period] ?? "Periode terpilih";
}

const TooltipCurrency = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-base-0 border border-border-200 rounded-lg px-3 py-2 shadow-lg text-xs">
            <p className="text-text-400 mb-1 font-medium">{label}</p>
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }} className="font-semibold">
                    {p.name}: {formatCurrency(p.value)}
                </p>
            ))}
        </div>
    );
};

const TooltipCount = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-base-0 border border-border-200 rounded-lg px-3 py-2 shadow-lg text-xs">
            <p className="text-text-400 mb-1 font-medium">{label}</p>
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }} className="font-semibold">
                    {p.name}: {p.value} transaksi
                </p>
            ))}
        </div>
    );
};

function ChartTypeToggle({ type, onChange }) {
    return (
        <div className="flex items-center gap-0.5 bg-base-100 rounded-lg p-0.5">
            <button
                type="button"
                onClick={() => onChange("bar")}
                title="Grafik batang"
                className={`p-1.5 rounded-md transition-colors ${type === "bar" ? "bg-base-0 shadow-sm text-primary-600" : "text-text-400 hover:text-text-600"}`}
            >
                <BarChart2 size={13} />
            </button>
            <button
                type="button"
                onClick={() => onChange("line")}
                title="Grafik garis"
                className={`p-1.5 rounded-md transition-colors ${type === "line" ? "bg-base-0 shadow-sm text-primary-600" : "text-text-400 hover:text-text-600"}`}
            >
                <TrendingUp size={13} />
            </button>
        </div>
    );
}

function ChartCard({ title, subtitle, action, children }) {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-start justify-between px-5 pt-4 pb-0">
                <div>
                    <h2 className="text-sm font-semibold text-text-800 tracking-tight">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-xs text-text-400 mt-0.5">{subtitle}</p>
                    )}
                </div>
                {action}
            </Card.Header>
            <Card.Body className="px-2 sm:px-3 py-3">{children}</Card.Body>
        </Card>
    );
}

function ChartCardSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Card.Header className="flex items-start justify-between px-5 pt-4 pb-0">
                <div>
                    <Skeleton className="h-4 w-24 mb-1.5" />
                    <Skeleton className="h-3 w-44" />
                </div>
                <Skeleton className="h-7 w-14 rounded-lg shrink-0" />
            </Card.Header>
            <Card.Body className="px-2 sm:px-3 py-3">
                <Skeleton className="h-[220px] w-full" />
            </Card.Body>
        </Card>
    );
}

export default function DashboardCharts() {
    const {
        isAdmin,
        isLoading,
        period,
        startDate,
        endDate,
        totalPendapatan,
        chartPendapatan,
        chartTransaksi,
        chartPerbandingan,
    } = useDashboard();

    const [pendapatanType, setPendapatanType] = useState("bar");
    const [transaksiType, setTransaksiType]   = useState("bar");
    const [perbType, setPerbType]             = useState("bar");

    const isMobile = useIsMobile();
    const pendapatanData = toMobileLabels(chartPendapatan, isMobile);
    const transaksiData = toMobileLabels(chartTransaksi, isMobile);
    const perbandinganData = toMobileLabels(chartPerbandingan, isMobile);

    useEffect(() => {
        if (period === "today" || period === "yesterday") {
            setPendapatanType("bar");
            setTransaksiType("bar");
        }
    }, [period]);

    const periodLabel = getPeriodLabel(period, startDate, endDate);

    if (isLoading) {
        return (
            <div className="flex flex-col gap-4">
                <ChartCardSkeleton />
                <ChartCardSkeleton />
                {isAdmin && <ChartCardSkeleton />}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            {/* Pendapatan */}
            <ChartCard
                title="Pendapatan"
                subtitle={`${periodLabel} · total ${formatCurrency(totalPendapatan)}`}
                action={<ChartTypeToggle type={pendapatanType} onChange={setPendapatanType} />}
            >
                <ResponsiveContainer width="100%" height={220}>
                    {pendapatanType === "bar" ? (
                        <BarChart data={pendapatanData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                            <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartPendapatan?.length ?? 0)} />
                            <YAxis tickFormatter={(v) => `${v / 1000}k`} axisLine={false} tickLine={false} tick={AXIS_TICK} width={42} />
                            <Tooltip content={<TooltipCurrency />} cursor={{ fill: "var(--color-base-100)" }} />
                            <Bar dataKey="pendapatan" name="Pendapatan" fill="var(--color-primary-600)" radius={[3, 3, 0, 0]} maxBarSize={24} />
                        </BarChart>
                    ) : (
                        <AreaChart data={pendapatanData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                            <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartPendapatan?.length ?? 0)} />
                            <YAxis tickFormatter={(v) => `${v / 1000}k`} axisLine={false} tickLine={false} tick={AXIS_TICK} width={42} />
                            <Tooltip content={<TooltipCurrency />} cursor={{ stroke: "var(--color-border-300)", strokeWidth: 1 }} />
                            <Area
                                type="monotone"
                                dataKey="pendapatan"
                                name="Pendapatan"
                                stroke="var(--color-primary-600)"
                                strokeWidth={2}
                                fill="var(--color-primary-600)"
                                fillOpacity={0.07}
                                dot={getSingleDot(chartPendapatan?.length ?? 0, "var(--color-primary-600)")}
                                activeDot={{ r: 4, strokeWidth: 0 }}
                            />
                        </AreaChart>
                    )}
                </ResponsiveContainer>
            </ChartCard>

            {/* Jumlah Transaksi */}
            <ChartCard
                title="Jumlah Transaksi"
                subtitle={periodLabel}
                action={<ChartTypeToggle type={transaksiType} onChange={setTransaksiType} />}
            >
                <ResponsiveContainer width="100%" height={220}>
                    {transaksiType === "bar" ? (
                        <BarChart data={transaksiData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                            <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartTransaksi?.length ?? 0)} />
                            <YAxis axisLine={false} tickLine={false} tick={AXIS_TICK} width={28} allowDecimals={false} />
                            <Tooltip content={<TooltipCount />} cursor={{ fill: "var(--color-base-100)" }} />
                            <Bar dataKey="transaksi" name="Transaksi" fill="var(--color-primary-600)" radius={[3, 3, 0, 0]} maxBarSize={24} />
                        </BarChart>
                    ) : (
                        <LineChart data={transaksiData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                            <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartTransaksi?.length ?? 0)} />
                            <YAxis axisLine={false} tickLine={false} tick={AXIS_TICK} width={28} allowDecimals={false} />
                            <Tooltip content={<TooltipCount />} cursor={{ stroke: "var(--color-border-300)", strokeWidth: 1 }} />
                            <Line
                                type="monotone"
                                dataKey="transaksi"
                                name="Transaksi"
                                stroke="var(--color-primary-600)"
                                strokeWidth={2}
                                dot={getSingleDot(chartTransaksi?.length ?? 0, "var(--color-primary-600)") || { fill: "var(--color-primary-600)", r: 3, strokeWidth: 0 }}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                        </LineChart>
                    )}
                </ResponsiveContainer>
            </ChartCard>

            {/* Pendapatan vs Laba — admin only */}
            {isAdmin && (
                <ChartCard
                    title="Pendapatan vs Laba"
                    subtitle={periodLabel}
                    action={<ChartTypeToggle type={perbType} onChange={setPerbType} />}
                >
                    <ResponsiveContainer width="100%" height={220}>
                        {perbType === "bar" ? (
                            <BarChart data={perbandinganData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={4}>
                                <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                                <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartPerbandingan?.length ?? 0)} />
                                <YAxis tickFormatter={(v) => `${v / 1000}k`} axisLine={false} tickLine={false} tick={AXIS_TICK} width={42} />
                                <Tooltip content={<TooltipCurrency />} cursor={{ fill: "var(--color-base-100)" }} />
                                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "4px" }} iconType="circle" iconSize={8} />
                                <Bar dataKey="pendapatan" name="Pendapatan" fill="var(--color-primary-600)" radius={[3, 3, 0, 0]} maxBarSize={18} />
                                <Bar dataKey="laba" name="Laba Bersih" fill="var(--color-secondary-500)" radius={[3, 3, 0, 0]} maxBarSize={18} />
                            </BarChart>
                        ) : (
                            <LineChart data={perbandinganData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                                <CartesianGrid vertical={false} stroke={GRID_STROKE} />
                                <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={AXIS_TICK} dy={6} interval={getXInterval(chartPerbandingan?.length ?? 0)} />
                                <YAxis tickFormatter={(v) => `${v / 1000}k`} axisLine={false} tickLine={false} tick={AXIS_TICK} width={42} />
                                <Tooltip content={<TooltipCurrency />} cursor={{ stroke: "var(--color-border-300)", strokeWidth: 1 }} />
                                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "4px" }} iconType="circle" iconSize={8} />
                                <Line type="monotone" dataKey="pendapatan" name="Pendapatan" stroke="var(--color-primary-600)" strokeWidth={2} dot={getSingleDot(chartPerbandingan?.length ?? 0, "var(--color-primary-600)")} activeDot={{ r: 4, strokeWidth: 0 }} />
                                <Line type="monotone" dataKey="laba" name="Laba Bersih" stroke="var(--color-secondary-500)" strokeWidth={2} dot={getSingleDot(chartPerbandingan?.length ?? 0, "var(--color-secondary-500)")} activeDot={{ r: 4, strokeWidth: 0 }} />
                            </LineChart>
                        )}
                    </ResponsiveContainer>
                </ChartCard>
            )}
        </div>
    );
}

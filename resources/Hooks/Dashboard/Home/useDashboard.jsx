import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

const DEFAULT_STATS = {
    total_pendapatan: 0,
    jumlah_transaksi: 0,
    laba_bersih: 0,
    barang_tidak_tersedia: [],
    chart_pendapatan: [],
    chart_transaksi: [],
    chart_perbandingan: [],
    trend: null,
    hutang_aktif: null,
    produk_terlaris: [],
    transaksi_terbaru: [],
    metode_pembayaran: null,
};

const DAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const formatChartLabel = (dateStr, period) => {
    const date = new Date(dateStr);
    const dayName = DAY_LABELS[date.getDay() === 0 ? 6 : date.getDay() - 1];
    const dateLabel = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(date);
    if (period === "7days") return `${dayName} ${dateLabel}`;
    return dateLabel;
};

export const useDashboard = () => {
    const { auth, stats, filters } = usePage().props;
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const offStart = router.on("start", () => setIsLoading(true));
        const offFinish = router.on("finish", () => setIsLoading(false));
        return () => {
            offStart();
            offFinish();
        };
    }, []);

    const isAdmin = auth?.user?.role === "admin";
    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Selamat pagi"
            : hour < 15
              ? "Selamat siang"
              : hour < 18
                ? "Selamat sore"
                : "Selamat malam";

    const data = stats ?? DEFAULT_STATS;
    const period = filters?.period ?? "today";

    const transformRevenueChart = (chartData) =>
        !Array.isArray(chartData)
            ? []
            : chartData.map((item) => ({
                  tanggal: formatChartLabel(item.date, period),
                  pendapatan: item.total ?? 0,
              }));

    const transformTransactionChart = (chartData) =>
        !Array.isArray(chartData)
            ? []
            : chartData.map((item) => ({
                  tanggal: formatChartLabel(item.date, period),
                  transaksi: item.total ?? 0,
              }));

    const transformComparisonChart = (chartData) =>
        !Array.isArray(chartData)
            ? []
            : chartData.map((item) => ({
                  tanggal: formatChartLabel(item.date, period),
                  pendapatan: item.pendapatan ?? 0,
                  laba: item.laba_bersih ?? 0,
              }));

    const totalPendapatan = data.total_pendapatan ?? 0;
    const jumlahTransaksi = data.jumlah_transaksi ?? 0;

    // Turunan yang bisa dihitung di FE tanpa BE
    const avgPerTransaksi =
        jumlahTransaksi > 0 ? Math.round(totalPendapatan / jumlahTransaksi) : 0;
    const margin =
        totalPendapatan > 0 && data.laba_bersih != null
            ? Math.round((data.laba_bersih / totalPendapatan) * 100)
            : null;

    return {
        isAdmin,
        isLoading,
        greeting,
        name: auth?.user?.name ?? "Pengguna",
        period: filters?.period ?? "today",
        startDate: filters?.start_date ?? null,
        endDate: filters?.end_date ?? null,

        totalPendapatan,
        jumlahTransaksi,
        labaBersih: data.laba_bersih,
        avgPerTransaksi,
        margin,

        trend: data.trend ?? null,
        hutangAktif: data.hutang_aktif ?? null,
        produkTerlaris: data.produk_terlaris ?? [],
        transaksiTerbaru: data.transaksi_terbaru ?? [],
        metodePembayaran: data.metode_pembayaran ?? null,

        barangTidakTersedia: data.barang_tidak_tersedia ?? [],
        chartPendapatan: transformRevenueChart(data.chart_pendapatan),
        chartTransaksi: transformTransactionChart(data.chart_transaksi),
        chartPerbandingan: transformComparisonChart(data.chart_perbandingan),
    };
};

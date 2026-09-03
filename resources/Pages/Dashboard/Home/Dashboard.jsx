import { Head } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import DashboardHeader from "@/Components/Fragments/Dashboard/Home/Content/DashboardHeader";
import DashboardStats from "@/Components/Fragments/Dashboard/Home/Content/DashboardStats";
import DashboardCharts from "@/Components/Fragments/Dashboard/Home/Content/DashboardCharts";
import DashboardPaymentMethods from "@/Components/Fragments/Dashboard/Home/Content/DashboardPaymentMethods";
import DashboardTopProducts from "@/Components/Fragments/Dashboard/Home/Content/DashboardTopProducts";
import DashboardRecentTransactions from "@/Components/Fragments/Dashboard/Home/Content/DashboardRecentTransactions";
import DashboardOutOfStock from "@/Components/Fragments/Dashboard/Home/Content/DashboardOutOfStock";

function Dashboard() {
    return (
        <>
            <Head title="Dashboard Statistik" />
            <div className="flex flex-col gap-5">
                <DashboardHeader />
                <DashboardStats />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
                    {/* Kolom utama — grafik + metode pembayaran */}
                    <div className="lg:col-span-2 flex flex-col gap-4">
                        <DashboardCharts />
                        <DashboardPaymentMethods />
                    </div>

                    {/* Rail kanan — ringkasan operasional */}
                    <div className="flex flex-col gap-4">
                        <DashboardOutOfStock />
                        <DashboardTopProducts />
                        <DashboardRecentTransactions />
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = [DashLayout];

export default Dashboard;

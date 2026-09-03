import { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import {
    LayoutDashboard,
    Users,
    ChevronLeft,
    User,
    PackagePlus,
    Users2,
    ReceiptText,
    LogOut,
} from "lucide-react";
import { useSidebar } from "@/Context/SidebarContext";
import BrandLogo from "@/Components/Elements/Common/BrandLogo";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import Tooltip from "@/Components/Elements/Common/Tooltip";

const MENUS = [
    {
        label: "Dasbor",
        href: "/dashboard",
        icon: LayoutDashboard,
        roles: ["admin", "staff"],
    },
    {
        label: "Manajemen Pengguna",
        href: "/dashboard/users",
        icon: Users,
        roles: ["admin"],
    },
    {
        label: "Manajemen Barang",
        href: "/dashboard/products",
        icon: PackagePlus,
        roles: ["admin", "staff"],
    },
    {
        label: "Manajemen Pelanggan",
        href: "/dashboard/customers",
        icon: Users2,
        roles: ["admin", "staff"],
    },
    {
        label: "Transaksi",
        href: "/dashboard/transactions",
        icon: ReceiptText,
        roles: ["admin", "staff"],
    },
    {
        label: "Profil",
        href: "/dashboard/profile",
        icon: User,
        roles: ["admin", "staff"],
    },
];

export default function Sidebar() {
    const { isOpen, toggle } = useSidebar();
    const {
        url,
        props: { auth },
    } = usePage();

    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const role = auth?.user?.role ?? "staff";
    const filteredMenus = MENUS.filter((menu) => menu.roles.includes(role));

    const handleLogout = () => {
        setShowLogoutConfirm(false);
        router.post("/logout");
    };

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={toggle}
            />

            <ConfirmModal
                isOpen={showLogoutConfirm}
                onClose={() => setShowLogoutConfirm(false)}
                onConfirm={handleLogout}
                title="Keluar dari Sistem"
                message="Apakah Anda yakin ingin keluar dari GunaJaya?"
                confirmText="Ya, Keluar"
            />
            <aside
                className={`fixed left-0 top-0 h-full bg-primary-600 z-50 flex flex-col transition-[width,transform] duration-300 ease-in-out
                ${isOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 md:translate-x-0 md:w-16"}`}
            >
                {/* Logo */}
                <div
                    className={`flex items-center h-14 px-4 border-b border-white/10 shrink-0 ${isOpen ? "justify-between" : "justify-center"}`}
                >
                    {isOpen && <BrandLogo variant="light" />}
                    <button
                        onClick={toggle}
                        className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0"
                    >
                        <ChevronLeft
                            size={14}
                            className={`text-white transition-transform duration-300 ${isOpen ? "" : "rotate-180 hidden md:block"}`}
                        />
                    </button>
                </div>

                {/* Menu */}
                <nav
                    className={`flex-1 py-4 flex flex-col gap-1 px-3 ${isOpen ? "px-2" : "px-1"}`}
                >
                    {filteredMenus.map((menu) => {
                        const Icon = menu.icon;
                        const isActive = url.split("?")[0] === menu.href;

                        const linkEl = (
                            <Link
                                href={menu.href}
                                className={`flex items-center rounded-lg transition-all duration-150 w-full
                                ${isOpen ? "gap-3 px-3 py-2.5" : "justify-center py-2.5"}
                                ${
                                    isActive
                                        ? "bg-white/25 text-white font-semibold"
                                        : "text-white/80 hover:bg-white/15 hover:text-white"
                                }`}
                            >
                                <Icon size={17} className="shrink-0" />
                                {isOpen && (
                                    <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
                                        {menu.label}
                                    </span>
                                )}
                            </Link>
                        );

                        return isOpen ? (
                            <div key={menu.href}>{linkEl}</div>
                        ) : (
                            <Tooltip key={menu.href} content={menu.label} side="right" className="w-full">
                                {linkEl}
                            </Tooltip>
                        );
                    })}
                </nav>

                {/* Tombol Keluar */}
                <div className={`p-3 border-t border-white/10 shrink-0`}>
                    {(() => {
                        const btn = (
                            <button
                                onClick={() => setShowLogoutConfirm(true)}
                                className={`w-full flex items-center rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-150
                                ${isOpen ? "gap-3 px-3 py-2.5" : "justify-center py-2.5"}`}
                            >
                                <LogOut size={17} className="shrink-0" />
                                {isOpen && (
                                    <span className="text-sm font-medium">Keluar</span>
                                )}
                            </button>
                        );
                        return isOpen ? btn : (
                            <Tooltip content="Keluar" side="right" className="w-full">
                                {btn}
                            </Tooltip>
                        );
                    })()}
                </div>
            </aside>
        </>
    );
}

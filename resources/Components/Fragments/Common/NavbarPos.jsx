import { Link } from "@inertiajs/react";
import { LayoutDashboard } from "lucide-react";
import BrandLogo from "@/Components/Elements/Common/BrandLogo";
import UserDropdown from "./UserDropdown";

export default function NavbarPos() {
    return (
        <nav className="fixed top-0 left-0 right-0 h-14 bg-primary-600 z-20 flex items-center justify-between px-6 shadow-md">
            {/* Kiri — Brand */}
            <BrandLogo variant="light" />

            {/* Kanan — Aksi */}
            <div className="flex items-center gap-3">
                {/* Tombol ke manajemen */}
                <Link
                    href="/dashboard"
                    className="flex items-center gap-2 text-white text-sm font-medium hover:text-blue-200 transition-colors"
                >
                    <LayoutDashboard size={15} />
                    <span>Manajemen</span>
                </Link>

                <div className="w-px h-4 bg-white/30" />

                {/* User dropdown */}
                <UserDropdown />
            </div>
        </nav>
    );
}

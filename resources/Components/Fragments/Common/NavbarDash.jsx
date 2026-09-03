import { Link } from "@inertiajs/react";
import { ShoppingCart, Menu } from "lucide-react";
import { useSidebar } from "@/Context/SidebarContext";
import UserDropdown from "./UserDropdown";

export default function NavbarDash() {
    const { isOpen, toggle } = useSidebar();

    return (
        <nav
            className={`fixed top-0 right-0 h-14 bg-base-0 border-b border-border-200 z-10 transition-[left] duration-300 shadow-md w-full md:w-auto md:left-16 ${isOpen ? "md:left-64" : ""}`}
        >
            <div className="flex items-center justify-between h-full px-4 md:px-6">
                {/* Kiri — Tombol Hamburger (Mobile) & Kasir */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={toggle}
                        className="md:hidden p-1.5 -ml-1.5 text-text-500 hover:text-text-700 hover:bg-base-100 rounded-lg transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                    <Link
                        href="/pos"
                        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-semibold transition-colors"
                    >
                        <ShoppingCart size={15} />
                        <span>Buka Kasir</span>
                    </Link>
                </div>

                {/* Kanan — User dropdown */}

                <UserDropdown variant="dark" />
            </div>
        </nav>
    );
}

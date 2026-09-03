import { useState } from "react";
import { LogOut, ChevronDown, User } from "lucide-react";
import { usePage } from "@inertiajs/react";
import { useLogout } from "@/Hooks/Auth/useLogout";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";

export default function UserDropdown({ variant = "light" }) {
    const { auth } = usePage().props;
    const { handleLogout } = useLogout();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const triggerLogout = () => {
        setDropdownOpen(false);
        setShowLogoutConfirm(true);
    };

    const confirmLogout = () => {
        setShowLogoutConfirm(false);
        handleLogout();
    };

    const avatarStyle =
        variant === "light"
            ? "bg-white/25" // untuk navbar navy (NavbarPos)
            : "bg-primary-600"; // untuk navbar putih (NavbarDash)

    const nameStyle = variant === "light" ? "text-white" : "text-text-900";

    const chevronStyle = variant === "light" ? "text-white" : "text-text-700";

    return (
        <>
            <ConfirmModal
                isOpen={showLogoutConfirm}
                onClose={() => setShowLogoutConfirm(false)}
                onConfirm={confirmLogout}
                title="Keluar dari Sistem"
                message="Apakah Anda yakin ingin keluar dari GunaJaya?"
                confirmText="Ya, Keluar"
            />
            <div className="relative">
                <button
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg transition-colors"
                >
                    <div
                        className={`w-7 h-7 rounded-full ${avatarStyle} flex items-center justify-center shrink-0`}
                    >
                        <User size={14} className="text-white" />
                    </div>
                    <span
                        className={`text-sm font-semibold hidden sm:inline ${nameStyle}`}
                    >
                        {auth?.user?.name ?? "Pengguna"}
                    </span>
                    <ChevronDown
                        size={14}
                        className={`${chevronStyle} transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                    />
                </button>

                {dropdownOpen && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setDropdownOpen(false)}
                        />
                        <div className="absolute right-0 mt-2 w-44 bg-base-0 border border-border-200 rounded-xl shadow-lg z-20 overflow-hidden">
                            <div className="px-4 py-3 border-b border-border-100">
                                <p className="text-xs text-text-500">
                                    Masuk sebagai
                                </p>
                                <p className="text-sm font-bold text-text-900 truncate mt-0.5">
                                    {auth?.user?.name ?? "Pengguna"}
                                </p>
                            </div>
                            <button
                                onClick={triggerLogout}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-danger-700 hover:bg-danger-50 transition-colors"
                            >
                                <LogOut size={14} />
                                Keluar
                            </button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

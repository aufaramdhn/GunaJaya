import { useState, useEffect } from "react";
import { Copyright } from "lucide-react";
import { usePage } from "@inertiajs/react";
import BrandLogo from "@/Components/Elements/Common/BrandLogo";
import AuthLeftPanel from "@/Components/Fragments/Auth/Content/AuthLeftPanel";
import AlertModal from "@/Components/Elements/Common/AlertModal";

export default function AuthLayout({ children }) {
    const { flash, errors } = usePage().props;
    const [flashModal, setFlashModal] = useState({
        open: false,
        type: "success",
        message: "",
        errors: {},
    });

    useEffect(() => {
        if (flash?.success) {
            setFlashModal({
                open: true,
                type: "success",
                message: flash.success,
                errors: {},
            });
        } else if (flash?.error) {
            setFlashModal({
                open: true,
                type: "error",
                message: flash.error,
                errors: {},
            });
        } else if (errors && Object.keys(errors).length > 0) {
            setFlashModal({
                open: true,
                type: "error",
                message: "Terjadi kesalahan pada data yang Anda masukkan.",
                errors: errors,
            });
        }
    }, [flash, errors]);

    return (
        <div className="min-h-screen flex">
            <AlertModal
                isOpen={flashModal.open}
                onClose={() =>
                    setFlashModal((prev) => ({ ...prev, open: false }))
                }
                type={flashModal.type}
                message={flashModal.message}
                errors={flashModal.errors}
            />
            <AuthLeftPanel />
            <div className="flex-1 flex flex-col justify-between bg-white px-12 py-10">
                <BrandLogo variant="dark" />
                <div className="w-full max-w-sm mx-auto">{children}</div>
                <p className="text-black text-xs">
                    <Copyright size={12} className="inline-block mr-1 mb-0.5" />
                    {new Date().getFullYear()} GunaJaya. Hak cipta dilindungi.
                </p>
            </div>
        </div>
    );
}

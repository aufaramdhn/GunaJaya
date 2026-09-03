import { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Fragments/Common/NavbarPos";
import AlertModal from "@/Components/Elements/Common/AlertModal";

export default function PosLayout({ children }) {
    const { flash, errors } = usePage().props;
    const [flashModal, setFlashModal] = useState({
        open: false,
        type: "success",
        message: "",
        errors: {},
    });

    useEffect(() => {
        if (flash?.success && !flash?.transaction) {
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
        <div className="h-screen sm:h-[100dvh] bg-base-50 flex flex-col overflow-hidden">
            <AlertModal
                isOpen={flashModal.open}
                onClose={() =>
                    setFlashModal((prev) => ({ ...prev, open: false }))
                }
                type={flashModal.type}
                message={flashModal.message}
                errors={flashModal.errors}
            />
            <Navbar />
            <main className="flex-1 flex flex-col min-h-0 px-4 pb-20 pt-16 md:px-8 md:pt-20 lg:pb-8 w-full max-w-[1600px] mx-auto">
                {children}
            </main>
        </div>
    );
}

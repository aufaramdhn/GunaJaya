import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";
import { SidebarProvider, useSidebar } from "@/Context/SidebarContext";
import Sidebar from "@/Components/Fragments/Common/Sidebar";
import NavbarDash from "@/Components/Fragments/Common/NavbarDash";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import DashboardBreadcrumb from "@/Components/Elements/Common/DashboardBreadcrumb";

export default function DashLayout({ children, breadcrumbItems = null }) {
    return (
        <SidebarProvider>
            <LayoutContent breadcrumbItems={breadcrumbItems}>
                {children}
            </LayoutContent>
        </SidebarProvider>
    );
}

function LayoutContent({ children, breadcrumbItems }) {
    const { isOpen } = useSidebar();
    const { flash, errors } = usePage().props;

    const [flashModal, setFlashModal] = useState({
        open: false,
        type: "success",
        message: "",
        errors: {},
    });

    useEffect(() => {
        const removeSuccessListener = router.on("success", (event) => {
            const page = event.detail.page;
            const pageFlash = page.props?.flash;
            const pageErrors = page.props?.errors;

            if (pageFlash?.success && !pageFlash?.installment) {
                setFlashModal({
                    open: true,
                    type: "success",
                    message: pageFlash.success,
                    errors: {},
                });
            } else if (pageFlash?.error) {
                setFlashModal({
                    open: true,
                    type: "error",
                    message: pageFlash.error,
                    errors: {},
                });
            } else if (pageErrors && Object.keys(pageErrors).length > 0) {
                setFlashModal({
                    open: true,
                    type: "error",
                    message: "Terjadi kesalahan pada data yang Anda masukkan.",
                    errors: pageErrors,
                });
            }
        });

        return removeSuccessListener;
    }, []);

    return (
        <div className="min-h-screen bg-base-100">
            <AlertModal
                isOpen={flashModal.open}
                onClose={() =>
                    setFlashModal((prev) => ({ ...prev, open: false }))
                }
                type={flashModal.type}
                message={flashModal.message}
                errors={flashModal.errors}
            />
            <Sidebar />
            <NavbarDash />
            <main
                className={`transition-[margin-left] duration-300 pt-14 md:ml-16 ${isOpen ? "md:ml-64" : ""}`}
            >
                <div className="p-4 sm:p-5 md:p-6">
                    <DashboardBreadcrumb items={breadcrumbItems} />
                    {children}
                </div>
            </main>
        </div>
    );
}

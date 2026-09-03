import { AlertTriangle, HelpCircle, Info, Trash2, CheckCircle2, X } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "../Buttons/Button";

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = "Konfirmasi",
    message = "Apakah kamu yakin?",
    confirmText = "Ya, Lanjutkan",
    cancelText = "Batal",
    loading = false,
    zIndex = "z-[60]",
    variant = "primary", // primary, danger, warning, success, info
}) => {
    const getVariantConfig = () => {
        switch (variant) {
            case "danger":
                return {
                    icon: <Trash2 className="text-danger-600" size={28} />,
                    iconBg: "bg-danger-50",
                    btnVariant: "danger",
                };
            case "warning":
                return {
                    icon: <AlertTriangle className="text-warning-600" size={28} />,
                    iconBg: "bg-warning-50",
                    btnVariant: "warning",
                };
            case "success":
                return {
                    icon: <CheckCircle2 className="text-success-600" size={28} />,
                    iconBg: "bg-success-50",
                    btnVariant: "success",
                };
            case "info":
                return {
                    icon: <Info className="text-info-600" size={28} />,
                    iconBg: "bg-info-50",
                    btnVariant: "info",
                };
            default:
                return {
                    icon: <HelpCircle className="text-primary-600" size={28} />,
                    iconBg: "bg-primary-50",
                    btnVariant: "primary",
                };
        }
    };

    const config = getVariantConfig();

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            zIndex={zIndex}
        >
            <div className="relative flex flex-col items-center text-center py-2">
                {/* Close Button Top Right */}
                <button 
                    onClick={onClose}
                    className="absolute -top-1 -right-1 p-1 text-text-400 hover:text-text-600 hover:bg-base-100 rounded-lg transition-colors"
                >
                    <X size={18} />
                </button>

                <div className={`w-16 h-16 ${config.iconBg} rounded-full flex items-center justify-center mb-5 border-4 border-white shadow-sm animate-in zoom-in duration-300`}>
                    {config.icon}
                </div>
                
                <h3 className="text-xl font-bold text-text-900 mb-2 leading-tight">
                    {title}
                </h3>
                <p className="text-text-500 text-sm mb-8 leading-relaxed max-w-[260px]">
                    {message}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <Button
                        onClick={onClose}
                        variant="ghost"
                        disabled={loading}
                        className="flex-1 order-2 sm:order-1"
                    >
                        {cancelText}
                    </Button>
                    <Button
                        onClick={onConfirm}
                        variant={config.btnVariant}
                        loading={loading}
                        disabled={loading}
                        className="flex-1 order-1 sm:order-2 shadow-sm"
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </ModalContainer>
    );
};

export default ConfirmModal;

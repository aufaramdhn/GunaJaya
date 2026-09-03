import React from "react";
import { CheckCircle, AlertCircle, AlertTriangle, Info, Dot } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "@/Components/Elements/Buttons/Button";

const STYLES = {
    success: {
        icon: CheckCircle,
        bg: "bg-success-50",
        color: "text-success-700",
        title: "Berhasil",
    },
    error: {
        icon: AlertCircle,
        bg: "bg-danger-50",
        color: "text-danger-700",
        title: "Terjadi Kesalahan",
    },
    warning: {
        icon: AlertTriangle,
        bg: "bg-warning-50",
        color: "text-warning-700",
        title: "Perhatian",
    },
    info: {
        icon: Info,
        bg: "bg-info-50",
        color: "text-info-700",
        title: "Informasi",
    },
};

const AlertModal = ({
    isOpen,
    onClose,
    type = "info",
    title,
    message,
    errors = {},
    closeText = "Tutup",
    zIndex = "z-[70]",
}) => {
    const s = STYLES[type] || STYLES.info;
    const Icon = s.icon;

    // Jika errors object, flatten jadi array
    const errorList = Object.values(errors).flat();

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            zIndex={zIndex}
        >
            <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div
                    className={`w-12 h-12 rounded-full ${s.bg} flex items-center justify-center mb-4`}
                >
                    <Icon size={24} className={s.color} />
                </div>

                {/* Title */}
                <h3 className="text-text-900 font-bold text-base mb-1">
                    {title ?? s.title}
                </h3>

                {/* Message */}
                {message && (
                    <p className="text-text-600 text-sm mb-4">{message}</p>
                )}

                {/* Error list */}
                {errorList.length > 0 && (
                    <ul className="w-full text-left flex flex-col gap-1.5 mb-4">
                        {errorList.map((err, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-danger-700"
                            >
                                <Dot size={16} className="mt-0.5 shrink-0" />
                                {err}
                            </li>
                        ))}
                    </ul>
                )}

                {/* Button */}
                <Button onClick={onClose} className="w-full mt-1">
                    {closeText}
                </Button>
            </div>
        </ModalContainer>
    );
};

export default AlertModal;

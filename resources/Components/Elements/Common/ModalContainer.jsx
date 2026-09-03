import React from "react";
import { createPortal } from "react-dom";
import ButtonClose from "../Buttons/ButtonClose";
import { useLockBodyScroll } from "@/Hooks/Common/useLockBodyScroll";

const ModalContainer = ({
    isOpen,
    onClose,
    title,
    children,
    size = "md",
    zIndex = "z-50",
    scrollable = true,
}) => {
    useLockBodyScroll(isOpen);

    if (!isOpen) return null;

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "3xl": "max-w-3xl",
        "4xl": "max-w-4xl",
    };

    return createPortal(
        <div
            className={`fixed inset-0 bg-black/45 backdrop-blur-sm ${zIndex} flex items-center justify-center p-4 overflow-y-auto`}
            onClick={onClose}
        >
            <div
                className={`bg-base-0 border border-border-200 rounded-2xl shadow-xl w-full ${sizes[size]} max-h-[90vh] flex flex-col overflow-hidden my-4`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                {title && (
                    <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4 border-b border-border-200">
                        <h3 className="text-text-900 font-bold text-base">
                            {title}
                        </h3>
                        <ButtonClose onClick={onClose} />
                    </div>
                )}

                {/* Content */}
                <div className={`px-4 py-4 md:px-6 md:py-5 ${scrollable ? "overflow-y-auto" : "overflow-hidden"}`}>{children}</div>
            </div>
        </div>,
        document.body
    );
};

export default ModalContainer;

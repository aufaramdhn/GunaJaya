import { ZoomIn } from "lucide-react";
import { createPortal } from "react-dom";
import ButtonClose from "@/Components/Elements/Buttons/ButtonClose";
import { useLockBodyScroll } from "@/Hooks/Common/useLockBodyScroll";

const ImagePreviewModal = ({ isOpen, onClose, src, alt = "Preview" }) => {
    useLockBodyScroll(isOpen && !!src);

    if (!isOpen || !src) return null;

    return createPortal(
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4 md:p-8"
            onClick={onClose}
        >
            <div
                className="relative bg-base-0 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-w-5xl w-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-border-200 bg-base-0">
                    <div className="flex items-center gap-2.5">
                        <ZoomIn size={18} className="text-text-500" />
                        <h3 className="text-text-900 font-bold text-base truncate">
                            {alt}
                        </h3>
                    </div>
                    <ButtonClose onClick={onClose} />
                </div>

                {/* Body */}
                <div className="bg-base-100 flex items-center justify-center p-0">
                    <img
                        src={src}
                        alt={alt}
                        className="max-w-full w-full h-auto max-h-[80vh] object-contain"
                    />
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ImagePreviewModal;

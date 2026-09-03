import { X } from "lucide-react";

const ButtonClose = ({ onClick, className = "" }) => (
    <button
        type="button"
        onClick={onClick}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-text-500 transition-colors hover:bg-base-100 hover:text-text-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 ${className}`}
    >
        <X size={18} />
    </button>
);

export default ButtonClose;

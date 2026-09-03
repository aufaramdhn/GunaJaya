import { Loader2 } from "lucide-react";

const Button = ({
    children,
    onClick = () => {},
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    loading = false,
    className = "",
    title = "",
}) => {
    const base =
        "rounded-lg font-semibold transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";

    const sizes = {
        md: "min-h-11 py-2.5 px-6 text-sm shadow-sm",
        sm: "min-h-8 py-1.5 px-3 text-xs shadow-sm",
        icon: "h-8 w-8 p-1.5 shadow-sm",
    };

    const variants = {
        primary:
            "bg-primary-700 text-white border border-transparent shadow shadow-primary-700/25 hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-700/30 hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0",
        ghost: "bg-base-0 border border-border-300 text-text-800 hover:bg-base-50 hover:text-primary-700",
        danger: "bg-danger-700 text-white border border-transparent shadow shadow-danger-700/25 hover:bg-danger-500 hover:shadow-lg hover:shadow-danger-700/30 hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0",
        "danger-ghost":
            "bg-base-0 border border-danger-500/30 text-danger-700 hover:bg-danger-50 hover:border-danger-500/60",

        // Varian khusus untuk ikon (dengan border dan warna spesifik aksi)
        icon: "bg-base-0 border border-border-200 text-text-600 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50 active:scale-[0.95]",
        "icon-primary":
            "bg-primary-50 border border-primary-200 text-primary-700 hover:bg-primary-100 hover:border-primary-300 hover:text-primary-800 active:scale-[0.95]",
        "icon-danger":
            "bg-danger-50 border border-danger-200 text-danger-700 hover:bg-danger-100 hover:border-danger-300 hover:text-danger-800 active:scale-[0.95]",
        "icon-warning":
            "bg-warning-50 border border-warning-200 text-warning-700 hover:bg-warning-100 hover:border-warning-300 hover:text-warning-800 active:scale-[0.95]",
        "icon-success":
            "bg-success-50 border border-success-200 text-success-700 hover:bg-success-100 hover:border-success-300 hover:text-success-800 active:scale-[0.95]",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            title={title}
            className={`${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`}
        >
            {loading ? (
                <>
                    <Loader2 size={16} className="animate-spin" />
                    Memproses...
                </>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;

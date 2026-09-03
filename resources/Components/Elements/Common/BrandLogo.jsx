const BrandLogo = ({ variant = "dark", className = "" }) => {
    const box =
        variant === "light"
            ? "bg-white/15 border border-white/25"
            : "bg-primary-600";
    const text = variant === "light" ? "text-white" : "text-white";
    const label = variant === "light" ? "text-white" : "text-primary-600";

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div
                className={`w-7 h-7 rounded ${box} flex items-center justify-center shrink-0`}
            >
                <span className={`${text} font-black text-xs`}>GJ</span>
            </div>
            <span className={`${label} font-bold text-sm tracking-wide`}>
                GunaJaya
            </span>
        </div>
    );
};

export default BrandLogo;

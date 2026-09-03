const Input = ({
    name,
    type = "text",
    value = "",
    onChange,
    placeholder,
    error,
    suffix,
    disabled = false,
    className = "",
    ...rest
}) => (
    <div className="flex flex-col gap-1">
        <div className="relative">
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className={`
                    w-full min-h-11 appearance-none truncate rounded-lg border px-4 py-3 text-sm font-medium leading-relaxed outline-none transition-all duration-150
                    ${suffix ? "pr-10" : ""}
                    ${
                        disabled
                            ? "bg-base-100 border-border-200 text-text-600 cursor-not-allowed"
                            : error
                              ? "bg-base-0 border-danger-500 text-text-900 focus:border-danger-700 focus:ring-2 focus:ring-danger-500/20"
                              : "bg-base-0 border-border-300 text-text-900 placeholder:text-text-500 focus:border-primary-600 focus:ring-2 focus:ring-primary-500/20"
                    }
                    ${className}
                `}
                {...rest}
            />
            {suffix && !disabled && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-500">
                    {suffix}
                </div>
            )}
        </div>
        {error && <p className="text-danger-700 text-xs">{error}</p>}
    </div>
);

export default Input;

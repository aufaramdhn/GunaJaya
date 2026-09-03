const Textarea = ({
    name,
    value = "",
    onChange,
    placeholder,
    rows = 3,
    error,
    disabled = false,
    className = "",
    ...rest
}) => (
    <div className="flex flex-col gap-1">
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            className={`
                w-full min-h-11 appearance-none resize-none rounded-lg border px-4 py-3 text-sm font-medium leading-relaxed outline-none transition-all duration-150
                ${
                    disabled
                        ? "bg-base-100 border-border-200 text-text-600 cursor-not-allowed"
                        : error
                          ? "bg-base-0 border-danger-500 text-text-900 placeholder:text-text-500 focus:border-danger-700 focus:ring-2 focus:ring-danger-500/20"
                          : "bg-base-0 border-border-300 text-text-900 placeholder:text-text-500 focus:border-primary-600 focus:ring-2 focus:ring-primary-500/20"
                }
                ${className}
            `}
            {...rest}
        />
        {error && <p className="text-danger-700 text-xs">{error}</p>}
    </div>
);

export default Textarea;

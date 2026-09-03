const Label = ({ htmlFor, children, error = false, className = "" }) => (
    <label
        htmlFor={htmlFor}
        className={`text-sm font-bold tracking-wide ${error ? "text-danger-700" : "text-text-900"} ${className}`}
    >
        {children}
    </label>
);

export default Label;

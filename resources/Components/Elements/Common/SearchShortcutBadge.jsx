export default function SearchShortcutBadge({ className = "" }) {
    return (
        <span
            className={`inline-flex items-center rounded-md border border-border-300 bg-primary-700
                 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white ${className}`}
        >
            Ctrl+K
        </span>
    );
}

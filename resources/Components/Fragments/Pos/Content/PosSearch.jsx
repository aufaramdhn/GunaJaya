import { Search, X } from "lucide-react";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";

export default function PosSearch({ search, onSearch, onClear }) {
    useSearchShortcut("pos-search-input");

    return (
        <div className="relative">
            <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-500"
            />
            <input
                id="pos-search-input"
                type="text"
                value={search}
                onChange={onSearch}
                placeholder="Cari nama barang..."
                className="w-full bg-base-0 border border-border-300 rounded-lg pl-9 pr-26 py-2.5 text-sm text-text-800 truncate placeholder:text-text-500 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-500/20"
            />

            <SearchShortcutBadge className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none" />

            {search && (
                <button
                    onClick={onClear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-500 hover:text-text-800"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
}

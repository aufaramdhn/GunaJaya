import React from "react";
import { Link } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Select from "@/Components/Elements/Inputs/Select";

const Pagination = ({ links, perPage = 10, onPerPageChange }) => {
    if (!links || links.length <= 1) return null;

    const displayLinks = links;

    const prevLink = displayLinks[0];
    const nextLink = displayLinks[displayLinks.length - 1];

    const navButtonClass = (link, isActive) => `
        w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all duration-200 border
        ${isActive
            ? "bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105 z-10"
            : "bg-base-0 border-border-200 text-text-600 hover:border-primary-500/50 hover:bg-primary-50 hover:text-primary-700"
        }
    `;

    const renderNavLink = (link, key, label) => {
        if (!link.url) {
            return (
                <span
                    key={key}
                    className="w-10 h-10 flex items-center justify-center rounded-xl border border-border-200 bg-base-50 text-text-300 cursor-not-allowed"
                >
                    {label}
                </span>
            );
        }

        return (
            <Link key={key} href={link.url} className={navButtonClass(link, link.active)}>
                {label}
            </Link>
        );
    };

    // Nomor halaman saja (tanpa tombol Previous/Next), buang placeholder "..." bawaan backend
    const pageLinks = displayLinks
        .slice(1, -1)
        .filter((link) => link.url || link.active);

    const activeIndex = pageLinks.findIndex((link) => link.active);

    // Bangun daftar index yang tampil: halaman pertama, terakhir, aktif ± 1, sisanya diringkas jadi "..."
    const siblingCount = 1;
    const visibleIndexes = pageLinks.reduce((acc, _, i) => {
        if (
            i === 0 ||
            i === pageLinks.length - 1 ||
            (activeIndex !== -1 && i >= activeIndex - siblingCount && i <= activeIndex + siblingCount)
        ) {
            acc.push(i);
        }
        return acc;
    }, []);

    const items = [];
    let prevIndex = null;
    for (const i of visibleIndexes) {
        if (prevIndex !== null && i - prevIndex > 1) {
            items.push({ dots: true, key: `dots-${i}` });
        }
        items.push({ dots: false, key: `page-${i}`, link: pageLinks[i] });
        prevIndex = i;
    }

    return (
        <div className="flex flex-col md:flex-row items-center justify-between px-6 py-5 border-t border-border-100 bg-base-0/30 gap-5">

            {/* Sisi Kiri: Per Page Selector */}
            <div className="flex items-center gap-3 order-2 md:order-1">
                <span className="text-sm font-medium text-text-500 whitespace-nowrap">
                    Tampilkan
                </span>
                <div className="w-24">
                    <Select
                        name="per_page"
                        value={perPage}
                        onChange={(e) => onPerPageChange?.(e.target.value)}
                        options={[
                            { value: 10, label: "10" },
                            { value: 20, label: "20" },
                            { value: 50, label: "50" },
                            { value: 100, label: "100" },
                        ]}
                        className="min-h-10! py-2! px-3!"
                    />
                </div>
                <span className="text-sm font-medium text-text-500 whitespace-nowrap">
                    baris
                </span>
            </div>

            {/* Sisi Kanan: Page Navigation */}
            <nav className="flex items-center gap-1.5 order-1 md:order-2" aria-label="Pagination">
                {renderNavLink(prevLink, "prev", <ChevronLeft size={18} />)}

                {items.map((entry) => {
                    if (entry.dots) {
                        return (
                            <span
                                key={entry.key}
                                className="w-10 h-10 flex items-center justify-center text-text-400 text-sm font-bold"
                            >
                                ...
                            </span>
                        );
                    }

                    return renderNavLink(entry.link, entry.key, entry.link.label);
                })}

                {renderNavLink(nextLink, "next", <ChevronRight size={18} />)}
            </nav>
        </div>
    );
};

export default Pagination;

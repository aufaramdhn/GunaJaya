import { Link, usePage } from "@inertiajs/react";
import { ChevronRight, Home } from "lucide-react";

const LABEL_BY_PATH = {
    "/dashboard": "Dasbor",
    "/dashboard/users": "Manajemen Pengguna",
    "/dashboard/products": "Manajemen Barang",
    "/dashboard/categories": "Manajemen Kategori",
    "/dashboard/customers": "Pelanggan",
    "/dashboard/profile": "Profil Saya",
};

function formatSegmentLabel(segment) {
    if (!segment) return "";
    if (/^\d+$/.test(segment)) return `#${segment}`;

    return segment
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export default function DashboardBreadcrumb({ items = null }) {
    const { url } = usePage();
    const pathname = (url || "").split("?")[0].split("#")[0];

    if (!pathname.startsWith("/dashboard")) {
        return null;
    }

    const crumbs =
        Array.isArray(items) && items.length > 0
            ? items.map((item, index) => ({
                  href: item.href,
                  label: item.label,
                  isLast: index === items.length - 1,
              }))
            : pathname
                  .split("/")
                  .filter(Boolean)
                  .map((segment, index, segments) => {
                      const href = `/${segments.slice(0, index + 1).join("/")}`;

                      return {
                          href,
                          label:
                              LABEL_BY_PATH[href] ||
                              formatSegmentLabel(segment),
                          isLast: index === segments.length - 1,
                      };
                  });

    return (
        <nav aria-label="Breadcrumb" className="mb-4 px-2 sm:px-0">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-2.5 text-sm leading-relaxed text-text-600 sm:gap-x-1.5 sm:text-sm">
                <li>
                    <Home size={14} className="text-text-500" />
                </li>

                {crumbs.map((crumb) => (
                    <li key={crumb.href} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-text-500" />

                        {crumb.isLast || !crumb.href ? (
                            <span className="font-semibold text-text-900">
                                {crumb.label}
                            </span>
                        ) : (
                            <Link
                                href={crumb.href}
                                className="hover:text-text-900 transition-colors"
                            >
                                {crumb.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

import { useEffect, useMemo, useState } from "react";
import { router } from "@inertiajs/react";

const sortOptionToQuery = {
    newest: { sort: "created_at", order: "desc" },
    oldest: { sort: "created_at", order: "asc" },
    name_asc: { sort: "name", order: "asc" },
    name_desc: { sort: "name", order: "desc" },
};

export const useCategoryFilterState = () => {
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("newest");
    const [allCategories, setAllCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const refresh = () => setRefreshTrigger((prev) => prev + 1);

    useEffect(() => {
        return router.on("success", () => {
            refresh();
        });
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        const loadCategories = async () => {
            const sortQuery =
                sortOptionToQuery[sort] || sortOptionToQuery.newest;
            const query = new URLSearchParams({
                sort: sortQuery.sort,
                order: sortQuery.order,
                _t: Date.now(),
            });

            if (allCategories.length === 0) {
                setIsLoading(true);
            }

            try {
                const response = await fetch(
                    `/dashboard/categories?${query.toString()}`,
                    {
                        method: "GET",
                        headers: {
                            Accept: "application/json",
                            "X-Requested-With": "XMLHttpRequest",
                        },
                        credentials: "same-origin",
                        signal: controller.signal,
                    },
                );

                if (!response.ok) {
                    throw new Error("Gagal memuat kategori");
                }

                const payload = await response.json();
                setAllCategories(Array.isArray(payload) ? payload : []);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setAllCategories([]);
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadCategories();

        return () => controller.abort();
    }, [sort, refreshTrigger]);

    const visibleCategories = useMemo(() => {
        const keyword = search.trim().toLowerCase();
        return (allCategories ?? []).filter((category) =>
            (category.name ?? "").toLowerCase().includes(keyword),
        );
    }, [allCategories, search]);

    const resetFilterState = () => {
        setSearch("");
        setSort("newest");
    };

    const updateCategory = (id, newData) => {
        setAllCategories((prev) =>
            prev.map((cat) => (cat.id === id ? { ...cat, ...newData } : cat))
        );
    };

    return {
        search,
        setSearch,
        sort,
        setSort,
        visibleCategories,
        isLoading,
        resetFilterState,
        refresh,
        updateCategory,
    };
};

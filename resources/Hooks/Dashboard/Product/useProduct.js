import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

const sortOptionToQuery = {
    newest: { sort: "created_at", order: "desc" },
    name_asc: { sort: "name", order: "asc" },
    name_desc: { sort: "name", order: "desc" },
    sell_price_asc: { sort: "sell_price", order: "asc" },
    sell_price_desc: { sort: "sell_price", order: "desc" },
    buy_price_asc: { sort: "buy_price", order: "asc" },
    buy_price_desc: { sort: "buy_price", order: "desc" },
    available_asc: { sort: "is_available", order: "asc" },
    available_desc: { sort: "is_available", order: "desc" },
};

const resolveSortOption = (sort, order) => {
    const match = Object.entries(sortOptionToQuery).find(
        ([, value]) => value.sort === sort && value.order === order,
    );

    return match?.[0] ?? "newest";
};

export const useProduct = () => {
    const { items, auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";
    const queryParams = new URLSearchParams(window.location.search);
    const [search, setSearch] = useState(queryParams.get("search") || "");
    const [category, setCategory] = useState(queryParams.get("category") || "");
    const [perPage, setPerPage] = useState(queryParams.get("per_page") || "10");
    const [sort, setSort] = useState(
        resolveSortOption(
            queryParams.get("sort") || "created_at",
            queryParams.get("order") || "desc",
        ),
    );
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const offStart = router.on("start", () => setIsLoading(true));
        const offFinish = router.on("finish", () => setIsLoading(false));
        return () => { offStart(); offFinish(); };
    }, []);

    const buildQuery = ({
        nextSearch = search,
        nextCategory = category,
        nextPerPage = perPage,
        nextSort = sort,
    } = {}) => {
        const sortQuery =
            sortOptionToQuery[nextSort] || sortOptionToQuery.newest;

        return {
            search: nextSearch || undefined,
            category: nextCategory || undefined,
            per_page: nextPerPage || undefined,
            sort: sortQuery.sort,
            order: sortQuery.order,
        };
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        router.get("/dashboard/products", buildQuery({ nextSearch: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handleFilterCategory = (value) => {
        setCategory(value);
        router.get("/dashboard/products", buildQuery({ nextCategory: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handlePerPageChange = (value) => {
        setPerPage(value);
        router.get("/dashboard/products", buildQuery({ nextPerPage: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const resetFilters = () => {
        setSearch("");
        setCategory("");
        setPerPage("10");
        setSort("newest");
        router.get(
            "/dashboard/products",
            {
                sort: "created_at",
                order: "desc",
                per_page: "10",
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleSort = (value) => {
        const nextSort = value || "newest";
        setSort(nextSort);
        router.get("/dashboard/products", buildQuery({ nextSort }), {
            preserveState: true,
            replace: true,
        });
    };

    return {
        isLoading,
        items: items?.data ?? items ?? [],
        links: items?.links ?? [],
        currentPage: items?.current_page ?? 1,
        isAdmin,
        search,
        handleSearch,
        category,
        handleFilterCategory,
        perPage,
        handlePerPageChange,
        sort,
        handleSort,
        resetFilters,
    };
};

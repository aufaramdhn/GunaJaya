import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

const sortOptionToQuery = {
    newest: { sort: "created_at", order: "desc" },
    name_asc: { sort: "name", order: "asc" },
    name_desc: { sort: "name", order: "desc" },
    debt_desc: { sort: "debt", order: "desc" },
    debt_asc: { sort: "debt", order: "asc" },
};

const resolveSortOption = (sort, order) => {
    const match = Object.entries(sortOptionToQuery).find(
        ([, value]) => value.sort === sort && value.order === order,
    );

    return match?.[0] ?? "newest";
};

export const useCustomer = () => {
    const { customers } = usePage().props;
    const queryParams = new URLSearchParams(window.location.search);
    const [search, setSearch] = useState(queryParams.get("search") || "");
    const [debtStatus, setDebtStatus] = useState(queryParams.get("debt_status") || "");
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
        nextDebtStatus = debtStatus,
        nextPerPage = perPage,
        nextSort = sort
    } = {}) => {
        const sortQuery =
            sortOptionToQuery[nextSort] || sortOptionToQuery.newest;

        return {
            search: nextSearch || undefined,
            debt_status: nextDebtStatus || undefined,
            per_page: nextPerPage || undefined,
            sort: sortQuery.sort,
            order: sortQuery.order,
        };
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        router.get("/dashboard/customers", buildQuery({ nextSearch: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handleFilterDebt = (value) => {
        setDebtStatus(value);
        router.get("/dashboard/customers", buildQuery({ nextDebtStatus: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handlePerPageChange = (value) => {
        setPerPage(value);
        router.get("/dashboard/customers", buildQuery({ nextPerPage: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const resetFilters = () => {
        setSearch("");
        setDebtStatus("");
        setPerPage("10");
        setSort("newest");
        router.get(
            "/dashboard/customers",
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
        router.get("/dashboard/customers", buildQuery({ nextSort }), {
            preserveState: true,
            replace: true,
        });
    };

    const isAdmin = usePage().props.auth?.user?.role === "admin";

    return {
        isLoading,
        customers: customers?.data ?? customers ?? [],
        links: customers?.links ?? [],
        currentPage: customers?.current_page ?? 1,
        search,
        handleSearch,
        debtStatus,
        handleFilterDebt,
        perPage,
        handlePerPageChange,
        resetFilters,
        sort,
        handleSort,
        isAdmin,
    };
};

import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

const sortOptionToQuery = {
    newest: { sort: "created_at", order: "desc" },
    name_asc: { sort: "name", order: "asc" },
    name_desc: { sort: "name", order: "desc" },
    username_asc: { sort: "username", order: "asc" },
    username_desc: { sort: "username", order: "desc" },
};

const resolveSortOption = (sort, order) => {
    const match = Object.entries(sortOptionToQuery).find(
        ([, value]) => value.sort === sort && value.order === order,
    );

    return match?.[0] ?? "newest";
};

export const useUser = () => {
    const { users } = usePage().props;
    const queryParams = new URLSearchParams(window.location.search);
    const [search, setSearch] = useState(queryParams.get("search") || "");
    const [role, setRole] = useState(queryParams.get("role") || "");
    const [perPage, setPerPage] = useState(queryParams.get("per_page") || "10");
    const [isLoading, setIsLoading] = useState(false);
    const [sort, setSort] = useState(
        resolveSortOption(
            queryParams.get("sort") || "created_at",
            queryParams.get("order") || "desc",
        ),
    );

    useEffect(() => {
        const offStart = router.on("start", () => setIsLoading(true));
        const offFinish = router.on("finish", () => setIsLoading(false));
        return () => { offStart(); offFinish(); };
    }, []);

    const buildQuery = ({
        nextSearch = search,
        nextRole = role,
        nextPerPage = perPage,
        nextSort = sort
    } = {}) => {
        const sortQuery =
            sortOptionToQuery[nextSort] || sortOptionToQuery.newest;

        return {
            search: nextSearch || undefined,
            role: nextRole || undefined,
            per_page: nextPerPage || undefined,
            sort: sortQuery.sort,
            order: sortQuery.order,
        };
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        router.get("/dashboard/users", buildQuery({ nextSearch: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handleFilterRole = (value) => {
        setRole(value);
        router.get("/dashboard/users", buildQuery({ nextRole: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const handlePerPageChange = (value) => {
        setPerPage(value);
        router.get("/dashboard/users", buildQuery({ nextPerPage: value }), {
            preserveState: true,
            replace: true,
        });
    };

    const resetFilters = () => {
        setSearch("");
        setRole("");
        setPerPage("10");
        setSort("newest");
        router.get(
            "/dashboard/users",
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
        router.get("/dashboard/users", buildQuery({ nextSort }), {
            preserveState: true,
            replace: true,
        });
    };

    const isAdmin = usePage().props.auth?.user?.role === "admin";
    const currentUserId = usePage().props.auth?.user?.id;

    return {
        isLoading,
        users: users?.data ?? users ?? [],
        links: users?.links ?? [],
        currentPage: users?.current_page ?? 1,
        search,
        handleSearch,
        role,
        handleFilterRole,
        perPage,
        handlePerPageChange,
        resetFilters,
        sort,
        handleSort,
        isAdmin,
        currentUserId,
    };
};

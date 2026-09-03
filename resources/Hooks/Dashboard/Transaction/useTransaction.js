import { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";

const URL = "/dashboard/transactions";

const sortToQuery = {
    newest: { sort: "created_at", order: "desc" },
    oldest: { sort: "created_at", order: "asc" },
    amount_desc: { sort: "total", order: "desc" },
};

const resolveSort = (sort, order) => {
    const match = Object.entries(sortToQuery).find(
        ([, v]) => v.sort === sort && v.order === order,
    );
    return match?.[0] ?? "newest";
};

export const useTransaction = () => {
    const { transactions, transaction_stats, cashiers, auth } =
        usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    const qp = new URLSearchParams(window.location.search);
    const [period, setPeriod] = useState(qp.get("period") || "today");
    const [method, setMethod] = useState(qp.get("method") || "");
    const [cashier, setCashier] = useState(qp.get("cashier") || "");
    const [search, setSearch] = useState(qp.get("search") || "");
    const [perPage, setPerPage] = useState(qp.get("per_page") || "10");
    const [sort, setSort] = useState(
        resolveSort(
            qp.get("sort") || "created_at",
            qp.get("order") || "desc",
        ),
    );
    const [startDate, setStartDate] = useState(qp.get("start_date") || null);
    const [endDate, setEndDate] = useState(qp.get("end_date") || null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const offStart = router.on("start", () => setIsLoading(true));
        const offFinish = router.on("finish", () => setIsLoading(false));
        return () => { offStart(); offFinish(); };
    }, []);

    const buildQuery = (over = {}) => {
        const s = { period, method, cashier, search, perPage, sort, startDate, endDate, ...over };
        const sq = sortToQuery[s.sort] || sortToQuery.newest;
        return {
            period: s.period && s.period !== "today" ? s.period : undefined,
            method: s.method || undefined,
            cashier: s.cashier || undefined,
            search: s.search || undefined,
            per_page: s.perPage || undefined,
            sort: sq.sort,
            order: sq.order,
            start_date: s.period === "custom" && s.startDate ? s.startDate : undefined,
            end_date: s.period === "custom" && s.endDate ? s.endDate : undefined,
        };
    };

    const go = (over) =>
        router.get(URL, buildQuery(over), {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });

    const handlePeriod = (value) => {
        setPeriod(value);
        if (value !== "custom") {
            setStartDate(null);
            setEndDate(null);
        }
        go({ period: value, startDate: value !== "custom" ? null : startDate, endDate: value !== "custom" ? null : endDate });
    };
    const handleMethod = (value) => {
        setMethod(value);
        go({ method: value });
    };
    const handleCashier = (value) => {
        setCashier(value);
        go({ cashier: value });
    };
    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        go({ search: value });
    };
    const handleSort = (value) => {
        const next = value || "newest";
        setSort(next);
        go({ sort: next });
    };
    const handlePerPageChange = (value) => {
        setPerPage(value);
        go({ perPage: value });
    };

    const handleCustomPeriod = (s, e) => {
        setStartDate(s);
        setEndDate(e);
        setPeriod("custom");
        go({ period: "custom", startDate: s, endDate: e });
    };

    const resetFilters = () => {
        setPeriod("today");
        setMethod("");
        setCashier("");
        setSearch("");
        setPerPage("10");
        setSort("newest");
        setStartDate(null);
        setEndDate(null);
        router.get(URL, {}, { preserveState: true, replace: true });
    };

    return {
        isLoading,
        startDate,
        endDate,
        handleCustomPeriod,
        transactions: transactions?.data ?? [],
        links: transactions?.links ?? [],
        currentPage: transactions?.current_page ?? 1,
        total: transactions?.total ?? 0,
        stats: transaction_stats ?? null,
        cashiers: cashiers ?? [],
        isAdmin,
        period,
        handlePeriod,
        method,
        handleMethod,
        cashier,
        handleCashier,
        search,
        handleSearch,
        sort,
        handleSort,
        perPage,
        handlePerPageChange,
        resetFilters,
        hasActiveFilter: Boolean(
            period !== "today" ||
                method ||
                cashier ||
                search ||
                sort !== "newest",
        ),
    };
};

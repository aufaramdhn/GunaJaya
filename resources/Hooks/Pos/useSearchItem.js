import { useState } from "react";
import { usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";

export const useSearchItem = () => {
    const { items } = usePage().props;
    const [search, setSearch] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        setIsLoading(true);
        router.get(
            "/pos",
            { search: value },
            {
                preserveState: true,
                replace: true,
                onFinish: () => setIsLoading(false),
            },
        );
    };

    const clearSearch = () => {
        setSearch("");
        setIsLoading(true);
        router.get("/pos", {}, {
            preserveState: true,
            replace: true,
            onFinish: () => setIsLoading(false),
        });
    };

    return { items, search, handleSearch, clearSearch, isLoading };
};

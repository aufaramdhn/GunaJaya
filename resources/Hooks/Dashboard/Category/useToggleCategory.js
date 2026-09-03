import { router } from "@inertiajs/react";
import { useState } from "react";

export const useToggleCategory = () => {
    const [isToggling, setIsToggling] = useState(false);

    const toggleCategory = (id, currentActive, onSuccess) => {
        setIsToggling(true);
        router.patch(`/dashboard/categories/${id}/toggle-active`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                setIsToggling(false);
                onSuccess?.();
            },
            onError: () => setIsToggling(false),
        });
    };

    return { toggleCategory, isToggling };
};

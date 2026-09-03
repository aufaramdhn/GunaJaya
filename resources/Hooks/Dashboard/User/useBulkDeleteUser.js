import { router } from "@inertiajs/react";
import { useState } from "react";

export const useBulkDeleteUser = () => {
    const [isDeleting, setIsDeleting] = useState(false);

    const bulkDelete = (ids, onSuccess) => {
        setIsDeleting(true);
        router.post(
            "/dashboard/users/bulk-delete",
            { ids },
            {
                onSuccess: () => {
                    setIsDeleting(false);
                    onSuccess?.();
                },
                onError: () => setIsDeleting(false),
            },
        );
    };

    return { bulkDelete, isDeleting };
};

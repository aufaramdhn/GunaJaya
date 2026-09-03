import { router } from "@inertiajs/react";
import { useState } from "react";

export const useDeleteCategory = () => {
    const [isDeleting, setIsDeleting] = useState(false);

    const deleteCategory = (id, onSuccess) => {
        setIsDeleting(true);
        router.delete(`/dashboard/categories/${id}`, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    const bulkDeleteCategories = (ids, onSuccess) => {
        setIsDeleting(true);
        router.post("/dashboard/categories/bulk-delete", { ids }, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    return { deleteCategory, bulkDeleteCategories, isDeleting };
};

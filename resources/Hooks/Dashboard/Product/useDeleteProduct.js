import { router } from "@inertiajs/react";
import { useState } from "react";

export const useDeleteProduct = () => {
    const [isDeleting, setIsDeleting] = useState(false);

    const deleteProduct = (id, onSuccess) => {
        setIsDeleting(true);
        router.delete(`/dashboard/products/${id}`, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    const bulkDeleteProducts = (ids, onSuccess) => {
        setIsDeleting(true);
        router.post("/dashboard/products/bulk-delete", { ids }, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    return { deleteProduct, bulkDeleteProducts, isDeleting };
};

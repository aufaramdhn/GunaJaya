import { router } from "@inertiajs/react";
import { useState } from "react";

export const useDeleteCustomer = () => {
    const [isDeleting, setIsDeleting] = useState(false);

    const deleteCustomer = (id, onSuccess) => {
        setIsDeleting(true);
        router.delete(`/dashboard/customers/${id}`, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    const bulkDeleteCustomers = (ids, onSuccess) => {
        setIsDeleting(true);
        router.post("/dashboard/customers/bulk-delete", { ids }, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    return { deleteCustomer, bulkDeleteCustomers, isDeleting };
};

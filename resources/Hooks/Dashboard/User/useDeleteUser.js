import { router } from "@inertiajs/react";
import { useState } from "react";

export const useDeleteUser = () => {
    const [isDeleting, setIsDeleting] = useState(false);

    const deleteUser = (id, onSuccess) => {
        setIsDeleting(true);
        router.delete(`/dashboard/users/${id}`, {
            onSuccess: () => {
                setIsDeleting(false);
                onSuccess?.();
            },
            onError: () => setIsDeleting(false),
        });
    };

    return { deleteUser, isDeleting };
};

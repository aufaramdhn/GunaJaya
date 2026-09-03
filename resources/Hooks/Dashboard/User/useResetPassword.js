import { useState } from "react";
import { router } from "@inertiajs/react";

export const useResetPassword = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);

    const confirmReset = (user) => {
        setSelectedUser(user);
        setShowConfirm(true);
    };

    const handleReset = () => {
        router.post(
            `/dashboard/users/${selectedUser.id}/reset-password`,
            {},
            {
                preserveState: true,
                onSuccess: () => {
                    setShowConfirm(false);
                },
                onError: () => {
                    setShowConfirm(false);
                },
            },
        );
    };

    return {
        selectedUser,
        showConfirm,
        setShowConfirm,
        confirmReset,
        handleReset,
    };
};

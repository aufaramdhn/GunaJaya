import { useState } from "react";
import { router } from "@inertiajs/react";

export const useToggleActive = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isToggling, setIsToggling] = useState(false);

    const confirmToggle = (user) => {
        setSelectedUser(user);
        setShowConfirm(true);
    };

    const handleToggle = () => {
        if (!selectedUser) return;
        setIsToggling(true);
        router.patch(
            `/dashboard/users/${selectedUser.id}/toggle-active`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    setShowConfirm(false);
                    setIsToggling(false);
                },
                onError: () => {
                    setShowConfirm(false);
                    setIsToggling(false);
                },
            },
        );
    };

    return {
        selectedUser,
        showConfirm,
        setShowConfirm,
        isToggling,
        confirmToggle,
        handleToggle,
    };
};

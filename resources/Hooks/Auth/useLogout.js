import { router } from "@inertiajs/react";

export const useLogout = () => {
    const handleLogout = () => {
        router.post("/logout", {}, {});
    };

    return { handleLogout };
};

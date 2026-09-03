import { useEffect } from "react";

export const useSearchShortcut = (inputId, enabled = true) => {
    useEffect(() => {
        if (!enabled || !inputId) return;

        const handleKeyDown = (event) => {
            const isShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";
            if (!isShortcut) return;

            event.preventDefault();

            const input = document.getElementById(inputId);
            if (!input) return;

            input.focus();
            if (typeof input.select === "function") {
                input.select();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [inputId, enabled]);
};

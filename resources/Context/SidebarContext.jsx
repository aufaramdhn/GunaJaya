import { createContext, useContext, useState } from "react";

const SidebarContext = createContext();

export function SidebarProvider({ children }) {
    // Default open on desktop, closed on mobile
    const [isOpen, setIsOpen] = useState(() => {
        if (typeof window === "undefined") return true;
        const saved = localStorage.getItem("sidebar_open");
        if (saved !== null) return saved === "true";
        return window.innerWidth > 768;
    });

    const toggle = () => setIsOpen((prev) => {
        const next = !prev;
        localStorage.setItem("sidebar_open", String(next));
        return next;
    });

    return (
        <SidebarContext.Provider value={{ isOpen, toggle }}>
            {children}
        </SidebarContext.Provider>
    );
}

export const useSidebar = () => useContext(SidebarContext);

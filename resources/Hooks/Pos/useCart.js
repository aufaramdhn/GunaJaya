import { useEffect, useState } from "react";

const CART_STORAGE_KEY = "pos_cart_items";

export const useCart = () => {
    const [cart, setCart] = useState(() => {
        if (typeof window === "undefined") return [];

        try {
            const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
            const parsedCart = storedCart ? JSON.parse(storedCart) : [];
            return Array.isArray(parsedCart) ? parsedCart : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        if (typeof window === "undefined") return;
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((c) => c.id === item.id);
            if (existing) {
                return prev.map((c) =>
                    c.id === item.id
                        ? {
                              ...c,
                              qty: c.qty + 1,
                              subtotal: (c.qty + 1) * c.sell_price,
                          }
                        : c,
                );
            }
            return [...prev, { ...item, qty: 1, subtotal: item.sell_price }];
        });
    };

    const updateQty = (id, qty) => {
        if (qty < 1) return removeFromCart(id);
        setCart((prev) =>
            prev.map((c) =>
                c.id === id ? { ...c, qty, subtotal: qty * c.sell_price } : c,
            ),
        );
    };

    const removeFromCart = (id) =>
        setCart((prev) => prev.filter((c) => c.id !== id));
    const clearCart = () => setCart([]);
    const total = cart.reduce((sum, c) => sum + c.subtotal, 0);
    const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

    return {
        cart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        total,
        totalItems,
    };
};

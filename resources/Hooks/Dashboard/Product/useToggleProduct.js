import { useState } from "react";
import { router } from "@inertiajs/react";

export const useToggleProduct = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isToggling, setIsToggling] = useState(false);

    const confirmToggle = (product) => {
        setSelectedProduct(product);
        setShowConfirm(true);
    };

    const handleToggle = () => {
        if (!selectedProduct) return;
        setIsToggling(true);
        router.patch(
            `/dashboard/products/${selectedProduct.id}/toggle-available`,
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
        selectedProduct,
        showConfirm,
        setShowConfirm,
        isToggling,
        confirmToggle,
        handleToggle,
    };
};

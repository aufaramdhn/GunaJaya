import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useEditProduct = (product, onSuccess, isAdmin = false) => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, put, processing, errors, clearErrors } = useForm({
        name: product?.name ?? "",
        image: null,
        image_url: product?.image_url ?? null,
        category_id: product?.category_id ?? "",
        buy_price: product?.buy_price ?? "",
        sell_price: product?.sell_price ?? "",
        is_available: product?.is_available ?? true,
    });

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (files?.length) {
            setData(name, files[0]);
            return;
        }

        setData(name, type === "checkbox" ? checked : value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // For staff, buy price input is hidden in UI; send fallback value required by current backend validation.
        const payload = isAdmin ? data : { ...data, buy_price: 0 };

        put(`/dashboard/products/${product.id}`, {
            data: payload,
            forceFormData: true,
            onSuccess: (page) => {
                setSuccessMessage(
                    page.props.flash?.success ?? "Barang berhasil diperbarui.",
                );
                onSuccess?.();
            },
            onError: () => setShowErrorModal(true),
        });
    };

    const closeErrorModal = () => {
        setShowErrorModal(false);
        clearErrors();
    };

    return {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
        showErrorModal,
        closeErrorModal,
        successMessage,
    };
};

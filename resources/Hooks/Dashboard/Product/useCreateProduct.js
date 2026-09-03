import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useCreateProduct = (onSuccess, isAdmin = false) => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            image: null,
            image_url: null,
            category_id: "",
            buy_price: "",
            sell_price: "",
            is_available: true,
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

        post("/dashboard/products", {
            data: payload,
            forceFormData: true,
            onSuccess: (page) => {
                reset();
                setData("image", null);
                setData("image_url", null);
                setSuccessMessage(
                    page.props.flash?.success ?? "Barang berhasil ditambahkan.",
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

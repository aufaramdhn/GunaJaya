import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useCreateCustomer = (onSuccess) => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            phone: "",
            address: "",
            notes: "",
        });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/dashboard/customers", {
            onSuccess: (page) => {
                reset();
                setSuccessMessage(
                    page.props.flash?.success ??
                        "Pelanggan berhasil ditambahkan.",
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

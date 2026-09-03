import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useEditCustomer = (customer, onSuccess) => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, put, processing, errors, clearErrors } = useForm({
        name: customer?.name ?? "",
        phone: customer?.phone ?? "",
        address: customer?.address ?? "",
        notes: customer?.notes ?? "",
    });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/dashboard/customers/${customer.id}`, {
            onSuccess: (page) => {
                setSuccessMessage(
                    page.props.flash?.success ??
                        "Data pelanggan berhasil diperbarui.",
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

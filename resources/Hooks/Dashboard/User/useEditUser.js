import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useEditUser = (user, onSuccess) => {
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, put, processing, errors, clearErrors } = useForm({
        name: user?.name ?? "",
        username: user?.username ?? "",
        email: user?.email ?? "",
        role: user?.role ?? "staff",
    });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/dashboard/users/${user.id}`, {
            onSuccess: (page) => {
                setSuccessMessage(
                    page.props.flash?.success ??
                        "Data pengguna berhasil diperbarui.",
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

import { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";

export const useEditProfile = () => {
    const { auth } = usePage().props;
    const user = auth?.user;

    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, put, processing, errors, reset, clearErrors, isDirty } =
        useForm({
            name: user?.name ?? "",
            username: user?.username ?? "",
        });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleReset = () => {
        reset();
        clearErrors();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowConfirmModal(true);
    };

    const handleConfirm = () => {
        setShowConfirmModal(false);
        put("/dashboard/profile", {
            onSuccess: (page) => {
                setSuccessMessage(
                    page.props.flash?.success ?? "Profil berhasil diperbarui.",
                );
                setShowSuccessModal(true);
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
        user,
        isDirty,
        handleReset,
        handleChange,
        handleSubmit,
        handleConfirm,
        processing,
        errors,
        showConfirmModal,
        setShowConfirmModal,
        showSuccessModal,
        setShowSuccessModal,
        showErrorModal,
        closeErrorModal,
        successMessage,
    };
};

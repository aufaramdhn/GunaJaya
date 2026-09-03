import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useChangePassword = () => {
    const [showModal, setShowModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm({
            current_password: "",
            password: "",
            password_confirmation: "",
        });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowConfirmModal(true);
    };

    const handleConfirm = (onClose) => {
        setShowConfirmModal(false);
        put("/dashboard/profile/password", {
            onSuccess: () => {
                onClose?.();
                reset();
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
        handleConfirm,
        processing,
        errors,
        showModal,
        setShowModal,
        showConfirmModal,
        setShowConfirmModal,
        showErrorModal,
        closeErrorModal,
        showCurrentPassword,
        setShowCurrentPassword,
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
    };
};

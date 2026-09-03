import { useState } from "react";
import { useForm } from "@inertiajs/react";

export const useChangePassword = () => {
    const [step, setStep] = useState(1);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            username: "",
            password: "",
            password_confirmation: "",
            user_id: "",
        });

    const handleChange = (e) => setData(e.target.name, e.target.value); // ← tambah ini

    // Step 1 — set verifiedUserId ke form
    const handleSubmit = (e) => {
        e.preventDefault();

        if (step === 1) {
            post("/forgot-password/check", {
                onSuccess: (page) => {
                    const userId = page.props.flash?.verified_user_id;
                    if (userId) {
                        setData("user_id", userId); // ← set ke form
                        setStep(2);
                        clearErrors();
                    }
                },
                onError: () => setShowErrorModal(true),
            });
            return;
        }

        setShowConfirmModal(true);
    };

    // Step 2 — post langsung, user_id sudah ada di data
    const handleConfirm = (onClose) => {
        setShowConfirmModal(false);
        post("/forgot-password/reset", {
            onSuccess: (page) => {
                onClose?.();
                setSuccessMessage(
                    page.props.flash?.success ?? "Kata sandi berhasil diubah.",
                );
                setShowSuccessModal(true);
                reset();
                setStep(1);
            },
            onError: () => setShowErrorModal(true),
        });
    };

    const closeErrorModal = () => {
        setShowErrorModal(false);
    };

    const closeAll = (onClose) => {
        onClose?.();
        setShowSuccessModal(false);
        setShowErrorModal(false);
        setShowConfirmModal(false);
        setStep(1);
        reset();
        clearErrors();
    };

    return {
        data,
        step,
        handleChange,
        handleSubmit,
        handleConfirm,
        processing,
        errors,
        showConfirmModal,
        setShowConfirmModal,
        showSuccessModal,
        closeAll,
        showErrorModal,
        closeErrorModal,
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
        successMessage,
    };
};

import React from "react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import ProfileChangePasswordForm from "@/Components/Fragments/Dashboard/Profile/Form/ProfileChangePasswordForm";
import { useChangePassword } from "@/Hooks/Dashboard/Profile/useChangePassword";

export default function ProfileChangePasswordModal({ isOpen, onClose }) {
    const {
        data,
        handleChange,
        handleSubmit,
        handleConfirm,
        processing,
        errors,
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
    } = useChangePassword();

    return (
        <>
            {/* Modal konfirmasi */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={() => handleConfirm(onClose)}
                title="Konfirmasi Ganti Kata Sandi"
                message="Apakah anda yakin ingin mengganti kata sandi?"
                confirmText="Ya, Ganti"
                loading={processing}
                variant="warning"
            />

            {/* Modal error */}
            <AlertModal
                isOpen={showErrorModal}
                onClose={closeErrorModal}
                type="error"
                errors={errors}
            />

            {/* Modal form */}
            <ModalContainer
                isOpen={isOpen}
                onClose={onClose}
                title="Ganti Kata Sandi"
            >
                <ProfileChangePasswordForm
                    data={data}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                    errors={errors}
                    showCurrentPassword={showCurrentPassword}
                    setShowCurrentPassword={setShowCurrentPassword}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    showConfirmPassword={showConfirmPassword}
                    setShowConfirmPassword={setShowConfirmPassword}
                    onClose={onClose}
                />
            </ModalContainer>
        </>
    );
}

import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import ChangePasswordForm from "@/Components/Fragments/Auth/Form/ChangePasswordForm";
import { useChangePassword } from "@/Hooks/Auth/useChangePassword";

export default function ChangePasswordModal({ isOpen, onClose }) {
    const {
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
    } = useChangePassword();

    return (
        <>
            {/* Modal konfirmasi */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={() => handleConfirm(onClose)}
                title="Konfirmasi Ganti Kata Sandi"
                message="Apakah kamu yakin ingin mengganti kata sandi?"
                confirmText="Ya, Ganti"
                loading={processing}
            />

            {/* Modal sukses */}
            <AlertModal
                isOpen={showSuccessModal}
                onClose={() => closeAll(onClose)}
                type="success"
                message={successMessage}
            />

            {/* Modal error */}
            <AlertModal
                isOpen={showErrorModal}
                onClose={closeErrorModal}
                type="error"
                errors={errors}
                zIndex="z-[60]"
            />

            {/* Modal form */}
            <ModalContainer
                isOpen={isOpen && !showSuccessModal}
                onClose={onClose}
                title="Atur Ulang Kata Sandi"
            >
                <ChangePasswordForm
                    data={data}
                    step={step}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                    processing={processing}
                    errors={errors}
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

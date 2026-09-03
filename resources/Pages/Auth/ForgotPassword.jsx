import { Head, router } from "@inertiajs/react";
import AuthLayout from "@/Components/Layouts/AuthLayout";
import ChangePasswordForm from "@/Components/Fragments/Auth/Form/ChangePasswordForm";
import { useChangePassword } from "@/Hooks/Auth/useChangePassword";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";

function ForgotPassword() {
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

    const handleSuccessClose = () => {
        closeAll(() => {
            router.visit("/login");
        });
    };

    const handleCancel = () => {
        router.visit("/login");
    };

    return (
        <>
            <Head title="Atur Ulang Kata Sandi" />
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={() => handleConfirm(handleSuccessClose)}
                title="Konfirmasi Ganti Kata Sandi"
                message="Apakah kamu yakin ingin mengganti kata sandi?"
                confirmText="Ya, Ganti"
                loading={processing}
            />
            <AlertModal
                isOpen={showSuccessModal}
                onClose={handleSuccessClose}
                type="success"
                message={successMessage}
            />
            <AlertModal
                isOpen={showErrorModal}
                onClose={closeErrorModal}
                type="error"
                errors={errors}
                zIndex="z-[60]"
            />
            
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-text-900 mb-1">
                    Atur Ulang Kata Sandi
                </h2>
                <p className="text-text-500 text-sm">
                    Atur ulang kata sandi akun GunaJaya kamu
                </p>
            </div>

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
                onClose={handleCancel}
            />
        </>
    );
}

ForgotPassword.layout = [AuthLayout];

export default ForgotPassword;

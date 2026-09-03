import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";

// Hooks
import { useLogin } from "@/Hooks/Auth/useLogin";

// Elements
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";

// Fragments
import ChangePasswordModal from "@/Components/Fragments/Auth/Modal/ChangePasswordModal";

export default function LoginForm() {
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
        showPassword,
        toggleShowPassword,
    } = useLogin();
    const [showChangePasswordModal, setShowChangePasswordModal] =
        useState(false);
    const fieldErrors = {
        ...errors,
        password: errors.password ?? errors.username,
    };

    return (
        <div>
            <ChangePasswordModal
                isOpen={showChangePasswordModal}
                onClose={() => setShowChangePasswordModal(false)}
            />
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-text-900 mb-1">
                    Selamat Datang
                </h2>
                <p className="text-text-500 text-sm">
                    Masuk untuk mengakses sistem GunaJaya
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Username */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="username" error={errors.username}>
                        Username
                    </Label>
                    <Input
                        name="username"
                        type="text"
                        value={data.username}
                        onChange={handleChange}
                        placeholder="Masukkan username kamu"
                        error={fieldErrors.username}
                    />
                </div>

                {/* Kata sandi */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="password" error={fieldErrors.password}>
                        Kata Sandi
                    </Label>
                    <Input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={data.password}
                        onChange={handleChange}
                        placeholder="Masukkan password"
                        error={fieldErrors.password}
                        suffix={
                            <button
                                type="button"
                                onClick={toggleShowPassword}
                                className="text-text-400 hover:text-text-700 transition-colors"
                            >
                                {showPassword ? (
                                    <EyeOff size={15} />
                                ) : (
                                    <Eye size={15} />
                                )}
                            </button>
                        }
                    />
                </div>

                {/* Lupa kata sandi */}
                <div className="flex items-center justify-end">
                    <button
                        type="button"
                        onClick={() => setShowChangePasswordModal(true)}
                        className="text-primary-600/60 hover:text-primary-600 text-xs transition-colors"
                    >
                        Lupa kata sandi?
                    </button>
                </div>

                {/* Submit */}
                <Button type="submit" loading={processing}>
                    <LogIn size={15} />
                    Masuk
                </Button>
            </form>
        </div>
    );
}

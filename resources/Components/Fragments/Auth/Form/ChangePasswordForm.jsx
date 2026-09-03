import { Eye, EyeOff, User } from "lucide-react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";

export default function ChangePasswordForm({
    data,
    step,
    handleChange,
    handleSubmit,
    errors,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    processing,
    onClose,
}) {
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-2">
                <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? "bg-primary-600 text-white" : "bg-base-100 text-text-500"}`}
                >
                    1
                </div>
                <div
                    className={`flex-1 h-px ${step >= 2 ? "bg-primary-600" : "bg-border-200"}`}
                />
                <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? "bg-primary-600 text-white" : "bg-base-100 text-text-500"}`}
                >
                    2
                </div>
            </div>

            {step === 1 ? (
                <>
                    <p className="text-text-600 text-sm">
                        Masukkan username akun kamu untuk melanjutkan.
                    </p>

                    {/* Username */}
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="username" error={!!errors.username}>
                            Username
                        </Label>
                        <Input
                            name="username"
                            value={data.username}
                            onChange={handleChange}
                            placeholder="Masukkan username akun"
                            error={errors.username}
                            suffix={
                                <User size={15} className="text-text-400" />
                            }
                        />
                    </div>
                </>
            ) : (
                <>
                    <p className="text-text-600 text-sm">
                        Username terverifikasi. Masukkan kata sandi baru kamu.
                    </p>

                    {/* Kata sandi baru */}
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="password" error={!!errors.password}>
                            Kata sandi baru
                        </Label>
                        <Input
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={data.password}
                            onChange={handleChange}
                            placeholder="Min. 8 karakter"
                            error={errors.password}
                            suffix={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    className="text-text-500 hover:text-text-800 transition-colors"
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

                    {/* Konfirmasi kata sandi */}
                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="password_confirmation"
                            error={!!errors.password_confirmation}
                        >
                            Konfirmasi kata sandi baru
                        </Label>
                        <Input
                            name="password_confirmation"
                            type={showConfirmPassword ? "text" : "password"}
                            value={data.password_confirmation}
                            onChange={handleChange}
                            placeholder="Ulangi kata sandi baru"
                            error={errors.password_confirmation}
                            suffix={
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((prev) => !prev)
                                    }
                                    className="text-text-500 hover:text-text-800 transition-colors"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={15} />
                                    ) : (
                                        <Eye size={15} />
                                    )}
                                </button>
                            }
                        />
                    </div>
                </>
            )}

            <div className="h-px bg-border-100" />

            <div className="flex gap-3 mt-4">
                <Button variant="ghost" className="flex-1" onClick={onClose}>
                    Batal
                </Button>
                <Button
                    type="submit"
                    loading={processing}
                    disabled={processing}
                    className="flex-1"
                >
                    {step === 1 ? "Lanjutkan" : "Simpan"}
                </Button>
            </div>
        </form>
    );
}

import React from "react";
import { Eye, EyeOff } from "lucide-react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";

export default function ProfileChangePasswordForm({
    data,
    handleChange,
    handleSubmit,
    errors,
    showCurrentPassword,
    setShowCurrentPassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    onClose,
}) {
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Password lama */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="current_password" error={!!errors.current_password}>
                    Kata sandi lama
                </Label>
                <Input
                    name="current_password"
                    type={showCurrentPassword ? "text" : "password"}
                    value={data.current_password}
                    onChange={handleChange}
                    placeholder="Masukkan kata sandi saat ini"
                    error={errors.current_password}
                    suffix={
                        <button
                            type="button"
                            onClick={() => setShowCurrentPassword((prev) => !prev)}
                            className="text-text-400 hover:text-text-600 transition-colors"
                        >
                            {showCurrentPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                    }
                />
            </div>

            {/* Password baru */}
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
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="text-text-400 hover:text-text-600 transition-colors"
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

            {/* Konfirmasi password baru */}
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
                            className="text-text-400 hover:text-text-600 transition-colors"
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

            {/* Actions */}
            <div className="flex gap-3 mt-1">
                <Button
                    type="button"
                    onClick={onClose}
                    variant="ghost"
                    className="flex-1"
                >
                    Batal
                </Button>
                <Button type="submit" className="flex-1">
                    Simpan Perubahan
                </Button>
            </div>
        </form>
    );
}

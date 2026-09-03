import React from "react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import Button from "@/Components/Elements/Buttons/Button";

export default function UserForm({
    data,
    handleChange,
    handleSubmit,
    processing,
    errors,
    showPassword = false,
    onClose,
}) {
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" error={!!errors.name}>
                    Nama lengkap
                </Label>
                <Input
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    error={errors.name}
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <Label htmlFor="username" error={!!errors.username}>
                    Username
                </Label>
                <Input
                    name="username"
                    value={data.username}
                    onChange={handleChange}
                    placeholder="Masukkan username"
                    error={errors.username}
                />
            </div>

            {showPassword && (
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="password" error={!!errors.password}>
                        Kata sandi
                    </Label>
                    <Input
                        name="password"
                        type="password"
                        value={data.password}
                        onChange={handleChange}
                        placeholder="Min. 8 karakter"
                        error={errors.password}
                    />
                </div>
            )}

            <div className="flex flex-col gap-1.5">
                <Label htmlFor="role" error={!!errors.role}>
                    Peran
                </Label>
                <Select
                    name="role"
                    value={data.role}
                    onChange={handleChange}
                    options={[
                        { value: "staff", label: "Staf" },
                        { value: "admin", label: "Admin" },
                    ]}
                    error={!!errors.role}
                />
                {errors.role && (
                    <p className="text-danger-500 text-xs">{errors.role}</p>
                )}
            </div>

            <div className="h-px bg-border-100" />

            <div className="flex gap-3 mt-4">
                <Button variant="ghost" className="flex-1" onClick={onClose}>
                    Batal
                </Button>
                <Button type="submit" loading={processing} disabled={processing} className="flex-1">
                    Simpan
                </Button>
            </div>
        </form>
    );
}

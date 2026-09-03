import React from "react";
import { RotateCcw } from "lucide-react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import { useEditProfile } from "@/Hooks/Dashboard/Profile/useEditProfile";

export default function ProfileForm() {
    const {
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
    } = useEditProfile();

    return (
        <>
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={handleConfirm}
                title="Simpan Perubahan"
                message="Apakah kamu yakin ingin menyimpan perubahan profil ini?"
                confirmText="Ya, Simpan"
                loading={processing}
                variant="info"
            />

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Nama lengkap */}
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

                {/* Username */}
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

                {/* Peran */}
                <div className="flex flex-col gap-1.5">
                    <Label>Peran</Label>
                    <div className="w-full bg-base-100 border border-border-200 rounded-lg px-4 py-2.5 text-sm text-text-500 cursor-not-allowed select-none">
                        {user?.role === "admin" ? "Admin" : "Staf"}
                    </div>
                    <p className="text-text-400 text-xs">
                        Peran tidak dapat diubah sendiri
                    </p>
                </div>

                <div className="h-px bg-border-100" />

                {/* Tombol Aksi */}
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={handleReset}
                            disabled={!isDirty}
                            title="Kembalikan ke data awal"
                            className="w-full sm:w-auto"
                        >
                            <RotateCcw size={14} />
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            loading={processing}
                            disabled={!isDirty}
                            className="flex-1 w-full"
                        >
                            Simpan Perubahan
                        </Button>
                    </div>
                    {!isDirty && (
                        <p className="text-xs text-text-400 text-center">
                            Ubah data di atas untuk mengaktifkan tombol simpan.
                        </p>
                    )}
                </div>
            </form>
        </>
    );
}

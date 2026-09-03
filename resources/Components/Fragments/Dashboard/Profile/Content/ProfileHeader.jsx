import React, { useState } from "react";
import { KeyRound } from "lucide-react";
import ProfileChangePasswordModal from "@/Components/Fragments/Dashboard/Profile/Modal/ProfileChangePasswordModal";
import Button from "../../../../Elements/Buttons/Button";

export default function ProfileHeader() {
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    return (
        <>
            <ProfileChangePasswordModal
                isOpen={showPasswordModal}
                onClose={() => setShowPasswordModal(false)}
            />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between w-full">
                <div className="min-w-0">
                    <h1 className="text-3xl font-bold text-text-800 leading-tight">
                        Profil Saya
                    </h1>
                    <p className="text-text-500 text-sm mt-0.5 leading-relaxed">
                        Kelola informasi akun kamu
                    </p>
                </div>
                <Button
                    onClick={() => setShowPasswordModal(true)}
                    variant="ghost"
                    size="sm"
                    className="w-full sm:w-auto"
                >
                    <KeyRound className="mr-2" size={16} />
                    Ganti Kata Sandi
                </Button>
            </div>
        </>
    );
}

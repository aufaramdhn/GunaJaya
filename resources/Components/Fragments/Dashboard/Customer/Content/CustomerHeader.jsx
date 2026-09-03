import React from "react";
import { UserPlus } from "lucide-react";
import Button from "@/Components/Elements/Buttons/Button";

export default function CustomerHeader({ onTambah }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h1 className="text-xl font-bold text-text-900 leading-tight">
                    Manajemen Pelanggan
                </h1>
                <p className="text-text-600 text-sm mt-0.5 leading-relaxed">
                    Kelola data profil pelanggan toko
                </p>
            </div>
            <Button onClick={onTambah} className="w-full sm:w-auto">
                <UserPlus size={15} />
                Tambah Pelanggan
            </Button>
        </div>
    );
}

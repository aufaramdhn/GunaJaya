import React from "react";
import { PackagePlus } from "lucide-react";
import { usePage } from "@inertiajs/react";
import Button from "@/Components/Elements/Buttons/Button";

export default function ProductHeader({ onTambah }) {
    const { auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h1 className="text-xl font-bold text-text-900">
                    Manajemen Barang
                </h1>
                <p className="text-text-600 text-sm mt-0.5">
                    Kelola data inventaris toko
                </p>
            </div>
            <Button onClick={onTambah} className="w-full sm:w-auto">
                <PackagePlus size={15} />
                Tambah Barang
            </Button>
        </div>
    );
}

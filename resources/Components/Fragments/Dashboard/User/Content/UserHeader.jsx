import { UserPlus } from "lucide-react";
import Button from "@/Components/Elements/Buttons/Button";

export default function UserHeader({ onTambah }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h1 className="text-xl font-bold text-text-900 leading-tight">
                    Manajemen Pengguna
                </h1>
                <p className="text-text-600 text-sm mt-0.5 leading-relaxed">
                    Kelola akun staf dan admin sistem
                </p>
            </div>
            <Button onClick={onTambah} className="w-full sm:w-auto">
                <UserPlus size={15} />
                Tambah Pengguna
            </Button>
        </div>
    );
}

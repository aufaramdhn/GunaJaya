import React, { useState } from "react";
import { Plus, Settings2, Tag } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";

import { useCreateCategory } from "@/Hooks/Dashboard/Category/useCreateCategory";

export default function CategoryOverviewCard({
    categories = [],
    onManageClick,
}) {
    const [showQuickAdd, setShowQuickAdd] = useState(false);

    const { data, handleChange, handleSubmit, processing, errors } =
        useCreateCategory(() => {
            setShowQuickAdd(false);
        });

    const handleQuickAddSubmit = (e) => {
        handleSubmit(e);
    };

    return (
        <div>
            <Card className="overflow-hidden border-border-200! shadow-sm">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center lg:px-5">
                    {/* Info: ikon + judul */}
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-warning-50 flex items-center justify-center shrink-0 border border-border-200">
                            <Tag className="text-warning-600" size={22} />
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-bold text-text-900 text-base lg:text-lg tracking-tight">
                                Kategori Barang
                            </h3>
                            <p className="text-xs text-text-500 mt-0.5 line-clamp-1">
                                Kelola klasifikasi barang untuk mempermudah
                                pemantauan stok.
                            </p>
                        </div>
                    </div>

                    {/* Statistik + aksi */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex items-baseline gap-1.5 sm:border-r sm:border-border-100 sm:pr-4">
                            <span className="text-2xl font-black text-text-900 leading-none">
                                {categories.length}
                            </span>
                            <span className="text-[10px] font-bold text-text-400 uppercase tracking-wider">
                                Kategori
                            </span>
                        </div>
                        <div className="flex items-center gap-2 ml-auto sm:ml-0">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={onManageClick}
                            >
                                <Settings2 size={15} />
                                Kelola
                            </Button>
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => setShowQuickAdd(true)}
                            >
                                <Plus size={16} />
                                Tambah
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Modal Tambah Cepat */}
            {showQuickAdd && (
                <ModalContainer
                    isOpen={showQuickAdd}
                    onClose={() => setShowQuickAdd(false)}
                    title="Tambah Cepat Kategori"
                    size="md"
                    zIndex="z-[60]"
                >
                    <form
                        onSubmit={handleQuickAddSubmit}
                        className="flex flex-col gap-4"
                    >
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold text-text-800">
                                Nama Kategori
                            </label>
                            <Input
                                value={data.name}
                                onChange={handleChange}
                                placeholder="Contoh: Bahan Bangunan"
                                autoFocus
                                required
                                error={errors.name}
                            />
                        </div>
                        <div className="flex flex-col gap-3 mt-4 sm:flex-row">
                            <Button
                                variant="ghost"
                                className="flex-1 w-full"
                                type="button"
                                onClick={() => setShowQuickAdd(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1 w-full"
                                loading={processing}
                            >
                                Simpan
                            </Button>
                        </div>
                    </form>
                </ModalContainer>
            )}
        </div>
    );
}

import React from "react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";
import { useQuickAddProduct } from "@/Hooks/Pos/useQuickAddProduct";
import { usePage } from "@inertiajs/react";

function formatThousands(val) {
    if (val === "" || val === null || val === undefined) return "";
    const n = Number(String(val).replace(/\./g, ""));
    if (isNaN(n)) return "";
    return n.toLocaleString("id-ID");
}

export default function QuickAddProductModal({ isOpen, onClose, onItemAdded }) {
    const { auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
    } = useQuickAddProduct(onItemAdded);

    const handlePriceChange = (e) => {
        const raw = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, "");
        handleChange({ target: { name: e.target.name, value: raw === "" ? "" : Number(raw) } });
    };

    return (
        <>
            <ModalContainer
                isOpen={isOpen}
                onClose={onClose}
                title="Tambah Barang Cepat"
                size="sm"
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="name" error={!!errors.name}>
                            Nama barang
                        </Label>
                        <Input
                            name="name"
                            value={data.name}
                            onChange={handleChange}
                            placeholder="Masukkan nama barang"
                            error={errors.name}
                        />
                    </div>

                    {isAdmin && (
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="buy_price" error={!!errors.buy_price}>
                                Harga beli
                            </Label>
                            <Input
                                name="buy_price"
                                type="text"
                                inputMode="numeric"
                                value={formatThousands(data.buy_price)}
                                onChange={handlePriceChange}
                                placeholder="0"
                                error={errors.buy_price}
                            />
                        </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="sell_price" error={!!errors.sell_price}>
                            Harga jual
                        </Label>
                        <Input
                            name="sell_price"
                            type="text"
                            inputMode="numeric"
                            value={formatThousands(data.sell_price)}
                            onChange={handlePriceChange}
                            placeholder="0"
                            error={errors.sell_price}
                        />
                    </div>

                    <p className="text-slate-400 text-xs -mt-1">
                        Barang akan otomatis tersimpan dengan status Tersedia
                        dan langsung masuk keranjang.
                    </p>

                    <div className="h-px bg-slate-100" />

                    <div className="flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            loading={processing}
                            className="flex-1"
                        >
                            Simpan & Tambah
                        </Button>
                    </div>
                </form>
            </ModalContainer>
        </>
    );
}

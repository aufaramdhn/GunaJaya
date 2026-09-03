import React, { useState } from "react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import { formatCurrency } from "@/Utils/formatters";
import Button from "@/Components/Elements/Buttons/Button";
import ImagePicker from "@/Components/Elements/Inputs/ImagePicker";

function formatThousands(val) {
    if (val === "" || val === null || val === undefined) return "";
    const n = Number(String(val).replace(/\./g, ""));
    if (isNaN(n)) return "";
    return n.toLocaleString("id-ID");
}

export default function ProductForm({
    data,
    handleChange,
    handleSubmit,
    processing,
    errors,
    isAdmin = false,
    onClose,
    onAddCategory,
    categories = [],
}) {
    const handleFileChange = (e) => {
        handleChange(e);
    };

    const handlePriceChange = (e) => {
        const raw = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, "");
        handleChange({
            target: { name: e.target.name, value: raw === "" ? "" : Number(raw) },
        });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Gambar Produk */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="image" error={!!errors.image}>
                    Gambar Produk (Opsional)
                </Label>
                <ImagePicker
                    name="image"
                    initialPreview={data.image_url}
                    onChange={handleFileChange}
                    error={errors.image}
                    hintSpecs="Rasio rekomendasi: <strong>16:9 (Landscape)</strong>. Max 2MB."
                />
            </div>

            {/* Nama barang */}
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

            {/* Kategori */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                    <Label htmlFor="category_id" error={!!errors.category_id}>
                        Kategori
                    </Label>
                    {isAdmin && (
                        <button
                            type="button"
                            onClick={onAddCategory}
                            className="text-xs font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
                        >
                            + Tambah Kategori
                        </button>
                    )}
                </div>
                {categories.length > 0 ? (
                    <Select
                        searchable
                        name="category_id"
                        value={data.category_id}
                        onChange={handleChange}
                        options={categories.map((cat) => ({
                            value: cat.id,
                            label: cat.name,
                        }))}
                        placeholder="Pilih atau cari kategori..."
                        error={!!errors.category_id}
                    />
                ) : (
                    <Input
                        name="category_id"
                        value={data.category_id}
                        onChange={handleChange}
                        placeholder="Masukkan kategori"
                        error={errors.category_id}
                    />
                )}
                {errors.category_id && (
                    <p className="text-danger-500 text-xs">{errors.category_id}</p>
                )}
            </div>

            {/* Harga Beli — admin only */}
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

            {/* Harga Jual */}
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

            {/* Status */}
            <div className="flex flex-col gap-1.5">
                <Label>Status ketersediaan</Label>
                <div className="grid grid-cols-2 gap-2">
                    <Button
                        type="button"
                        onClick={() =>
                            handleChange({
                                target: { name: "is_available", value: true },
                            })
                        }
                        variant={data.is_available ? "primary" : "ghost"}
                        className={
                            !data.is_available
                                ? "text-text-500 font-medium"
                                : ""
                        }
                    >
                        Tersedia
                    </Button>
                    <Button
                        type="button"
                        onClick={() =>
                            handleChange({
                                target: { name: "is_available", value: false },
                            })
                        }
                        variant={!data.is_available ? "primary" : "ghost"}
                        className={
                            data.is_available
                                ? "text-text-500 font-medium"
                                : ""
                        }
                    >
                        Tidak Tersedia
                    </Button>
                </div>
            </div>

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
                    Simpan
                </Button>
            </div>
        </form>
    );
}

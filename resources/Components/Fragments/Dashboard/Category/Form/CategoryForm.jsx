import React from "react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Button from "@/Components/Elements/Buttons/Button";

export default function CategoryForm({
    data,
    handleChange,
    handleSubmit,
    processing,
    errors,
    onClose,
}) {
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" error={!!errors.name}>
                    Nama Kategori
                </Label>
                <Input
                    id="name"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama kategori"
                    error={errors.name}
                    autoFocus
                />
            </div>

            <div className="h-px bg-border-100" />

            <div className="flex gap-3 mt-2">
                <Button variant="ghost" className="flex-1" onClick={onClose} type="button">
                    Batal
                </Button>
                <Button type="submit" loading={processing} disabled={processing} className="flex-1">
                    Simpan
                </Button>
            </div>
        </form>
    );
}

import React from "react";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Textarea from "@/Components/Elements/Inputs/Textarea";
import Button from "@/Components/Elements/Buttons/Button";

export default function CustomerForm({
    data,
    handleChange,
    handleSubmit,
    processing,
    errors,
    onClose,
}) {
    const handlePhoneChange = (e) => {
        const raw = e.target.value.replace(/[^0-9]/g, "");
        handleChange({ target: { name: "phone", value: raw } });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Nama */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" error={!!errors.name}>
                    Nama pelanggan
                </Label>
                <Input
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama pelanggan"
                    error={errors.name}
                />
            </div>

            {/* No HP */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone" error={!!errors.phone}>
                    No HP
                </Label>
                <Input
                    name="phone"
                    type="text"
                    inputMode="numeric"
                    value={data.phone}
                    onChange={handlePhoneChange}
                    placeholder="08xxxxxxxxxx"
                    error={errors.phone}
                />
            </div>

            {/* Alamat */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="address" error={!!errors.address}>
                    Alamat
                </Label>
                <Textarea
                    name="address"
                    value={data.address}
                    onChange={handleChange}
                    placeholder="Masukkan alamat pelanggan"
                    rows={3}
                    error={errors.address}
                />
            </div>

            {/* Catatan */}
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="notes">
                    Catatan khusus{" "}
                    <span className="text-text-400 font-normal">
                        (opsional)
                    </span>
                </Label>
                <Textarea
                    name="notes"
                    value={data.notes}
                    onChange={handleChange}
                    placeholder="Catatan tambahan tentang pelanggan..."
                    rows={2}
                />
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

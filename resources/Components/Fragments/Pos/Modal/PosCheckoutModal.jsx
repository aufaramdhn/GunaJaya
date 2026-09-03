import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import { AlertTriangle } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import SearchableSelect from "@/Components/Elements/Common/SearchableSelect";
import Label from "@/Components/Elements/Common/Label";
import Input from "@/Components/Elements/Inputs/Input";
import Textarea from "@/Components/Elements/Inputs/Textarea";
import Button from "@/Components/Elements/Buttons/Button";
import { formatCurrency } from "@/Utils/formatters";
import { getQuickAmounts } from "@/Utils/paymentHelper";
import { useQuickAddCustomer } from "@/Hooks/Pos/useQuickAddCustomer";

export default function PosCheckoutModal({
    isOpen,
    onClose,
    data,
    handleChange,
    handleSubmit,
    processing,
    errors,
    total,
}) {
    const { customers } = usePage().props;
    const [customerOptions, setCustomerOptions] = useState(customers ?? []);

    useEffect(() => {
        setCustomerOptions(customers ?? []);
    }, [customers]);

    const isCashPaymentInsufficient =
        data.payment_method === "cash" &&
        Number(data.amount_paid || 0) < Number(total || 0);

    const isTransferPaymentInsufficient =
        data.payment_method === "transfer" &&
        Number(data.amount_paid || 0) < Number(total || 0);

    const isDirectPaymentInsufficient =
        isCashPaymentInsufficient || isTransferPaymentInsufficient;

    const {
        showAddCustomerForm,
        customerData,
        customerProcessing,
        customerErrors,
        handleCustomerChange,
        toggleAddCustomerForm,
        closeAddCustomerForm,
        submitNewCustomer,
    } = useQuickAddCustomer((customerId, createdCustomer) => {
        if (createdCustomer?.id) {
            setCustomerOptions((prev) => {
                if (
                    prev.some(
                        (c) => Number(c.id) === Number(createdCustomer.id),
                    )
                ) {
                    return prev;
                }

                return [...prev, createdCustomer].sort((a, b) =>
                    String(a?.name ?? "").localeCompare(
                        String(b?.name ?? ""),
                        "id",
                        {
                            sensitivity: "base",
                        },
                    ),
                );
            });
        }

        handleChange({
            target: {
                name: "customer_id",
                value: customerId,
            },
        });
    });

    const formatThousands = (val) => {
        if (val === "" || val === null || val === undefined) return "";
        const n = Number(String(val).replace(/\./g, ""));
        if (isNaN(n)) return "";
        return n.toLocaleString("id-ID");
    };

    const handleAmountPaidChange = (e) => {
        const raw = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, "");
        handleChange({ target: { name: "amount_paid", value: raw === "" ? "" : Number(raw) } });
    };

    // Calculate Debt (Using Real Data from Backend via Inertia props)
    const selectedCustomer = (customerOptions ?? []).find(
        (c) => Number(c.id) === Number(data.customer_id),
    );
    const selectedCustomerDebt = selectedCustomer?.debt ?? 0;

    const quickAmounts = getQuickAmounts(total);

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title="Proses Pembayaran"
            size={data.payment_method === "kasbon" ? "4xl" : "md"}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Total */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 flex justify-between items-center">
                    <span className="text-slate-500 text-sm font-medium">
                        Total Pembayaran
                    </span>
                    <span className="text-slate-800 font-bold text-xl">
                        {formatCurrency(total)}
                    </span>
                </div>

                {/* Error barang tidak tersedia */}
                {errors.items && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex gap-2.5 items-start text-red-700 animate-in fade-in slide-in-from-top-1">
                        <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                        <div className="text-xs font-semibold flex-1">
                            <span className="block text-red-800 font-bold mb-0.5">
                                Gagal Memproses:
                            </span>
                            {errors.items}
                        </div>
                    </div>
                )}

                {/* Metode bayar */}
                <div className="flex flex-col gap-1.5">
                    <Label>Metode pembayaran</Label>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { value: "cash", label: "Tunai" },
                            { value: "transfer", label: "Transfer" },
                            { value: "kasbon", label: "Hutang" },
                        ].map((m) => (
                            <Button
                                key={m.value}
                                type="button"
                                onClick={() =>
                                    handleChange({
                                        target: {
                                            name: "payment_method",
                                            value: m.value,
                                        },
                                    })
                                }
                                variant={
                                    data.payment_method === m.value
                                        ? "primary"
                                        : "ghost"
                                }
                                className={
                                    data.payment_method !== m.value
                                        ? "text-slate-600 font-semibold"
                                        : ""
                                }
                            >
                                {m.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className={`grid gap-4 items-start transition-all ${data.payment_method === "kasbon" ? "md:grid-cols-2" : "md:grid-cols-1"}`}>
                    {/* BLOK PELANGGAN (KHUSUS HUTANG) - KOLOM KIRI */}
                    {data.payment_method === "kasbon" && (
                        <div className="flex flex-col gap-3 p-3 bg-red-50/50 border border-red-100 rounded-xl h-full">
                            {/* Dropdown Pelanggan ditaruh di atas agar Select tidak terpotong saat dibuka */}
                            <div className="flex flex-col gap-1.5">
                                <Label
                                    htmlFor="customer_id"
                                    error={!!errors.customer_id}
                                >
                                    Pelanggan (Wajib Hutang)
                                </Label>
                                <SearchableSelect
                                    name="customer_id"
                                    value={data.customer_id}
                                    onChange={handleChange}
                                    options={(customerOptions ?? []).map((c) => ({
                                        value: c.id,
                                        label: c.name,
                                        sublabel: c.phone || null,
                                        ...(c.debt > 0 && {
                                            badge: (
                                                <>
                                                    <AlertTriangle size={10} />
                                                    Rp{" "}
                                                    {Number(c.debt).toLocaleString(
                                                        "id-ID",
                                                    )}
                                                </>
                                            ),
                                        }),
                                    }))}
                                    placeholder="Cari pelanggan..."
                                    error={!!errors.customer_id}
                                />
                                {errors.customer_id && (
                                    <p className="text-red-600 text-xs">
                                        {errors.customer_id}
                                    </p>
                                )}

                                {/* Notifikasi Sisa Hutang Real-Time */}
                                {selectedCustomerDebt > 0 && (
                                    <div className="mt-1 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3 shadow-sm animate-in fade-in slide-in-from-top-1">
                                        <AlertTriangle
                                            size={14}
                                            className="text-red-600 mt-0.5 shrink-0"
                                        />
                                        <div className="text-red-600 font-medium text-xs flex-1">
                                            <span className="block text-red-800 font-bold mb-0.5">
                                                Perhatian! Riwayat Piutang:
                                            </span>
                                            Pelanggan ini tercatat masih memiliki
                                            sisa hutang sebelumnya sebesar{" "}
                                            <strong>
                                                {formatCurrency(
                                                    selectedCustomerDebt,
                                                )}
                                            </strong>
                                            .
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={toggleAddCustomerForm}
                                    className="self-start text-xs font-semibold text-primary-600 hover:text-primary-700 mt-1"
                                >
                                    {showAddCustomerForm
                                        ? "Batal tambah pelanggan"
                                        : "+ Atau tambah pelanggan baru"}
                                </button>
                            </div>

                            {/* Form Pelanggan Baru */}
                            {showAddCustomerForm && (
                                <div className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col gap-2 shadow-sm animate-in fade-in slide-in-from-top-2">
                                    <Label
                                        htmlFor="name"
                                        error={!!customerErrors.name}
                                    >
                                        Nama pelanggan
                                    </Label>
                                    <Input
                                        name="name"
                                        value={customerData.name}
                                        onChange={handleCustomerChange}
                                        placeholder="Contoh: Budi"
                                        error={customerErrors.name}
                                    />

                                    <Label
                                        htmlFor="phone"
                                        error={!!customerErrors.phone}
                                    >
                                        No. HP
                                    </Label>
                                    <Input
                                        type="text"
                                        inputMode="numeric"
                                        name="phone"
                                        value={customerData.phone}
                                        onChange={(e) => {
                                            const raw = e.target.value.replace(/[^0-9]/g, "");
                                            handleCustomerChange({ target: { name: "phone", value: raw } });
                                        }}
                                        placeholder="08xxxxxxxxxx"
                                        error={customerErrors.phone}
                                    />

                                    <Label
                                        htmlFor="address"
                                        error={!!customerErrors.address}
                                    >
                                        Alamat (opsional)
                                    </Label>
                                    <Textarea
                                        name="address"
                                        value={customerData.address}
                                        onChange={handleCustomerChange}
                                        placeholder="Masukkan alamat lengkap..."
                                        rows={2}
                                        error={customerErrors.address}
                                    />

                                    <Label
                                        htmlFor="notes"
                                        error={!!customerErrors.notes}
                                    >
                                        Catatan (opsional)
                                    </Label>
                                    <Textarea
                                        name="notes"
                                        value={customerData.notes}
                                        onChange={handleCustomerChange}
                                        placeholder="Catatan tambahan untuk pelanggan ini..."
                                        rows={2}
                                        error={customerErrors.notes}
                                    />

                                    <div className="flex justify-end gap-2 pt-2">
                                        <Button
                                            type="button"
                                            onClick={closeAddCustomerForm}
                                            variant="ghost"
                                            size="sm"
                                        >
                                            Batal
                                        </Button>
                                        <Button
                                            type="button"
                                            onClick={submitNewCustomer}
                                            disabled={customerProcessing}
                                            loading={customerProcessing}
                                            size="sm"
                                        >
                                            Simpan pelanggan
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* BLOK INPUT NOMINAL (JUMLAH BAYAR DP/CASH) - KOLOM KANAN */}
                    <div className="flex flex-col gap-3 h-full">
                        <div className="flex flex-col gap-4 p-4 bg-white border border-slate-200 rounded-xl h-full">
                            {/* Metode DP (Khusus Kasbon) pindah ke Kolom Kanan Atas */}
                            {data.payment_method === "kasbon" && (
                                <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-4">
                                    <Label>Metode Pembayaran DP</Label>
                                    <div className="flex gap-2">
                                        {["cash", "transfer"].map((m) => (
                                            <Button
                                                key={m}
                                                type="button"
                                                onClick={() =>
                                                    handleChange({
                                                        target: {
                                                            name: "dp_payment_method",
                                                            value: m,
                                                        },
                                                    })
                                                }
                                                variant={
                                                    (data.dp_payment_method ||
                                                        "cash") === m
                                                        ? "primary"
                                                        : "ghost"
                                                }
                                                className={`flex-1 ${(data.dp_payment_method || "cash") !== m ? "text-slate-500 font-semibold bg-slate-50 border-slate-200" : ""}`}
                                                size="sm"
                                            >
                                                {m === "cash" ? "Tunai" : "Transfer"}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {(data.payment_method === "cash" ||
                                data.payment_method === "transfer" ||
                                data.payment_method === "kasbon") && (
                                <div className="flex flex-col gap-3 flex-1">
                                    <div className="flex flex-col gap-1.5">
                                        <Label
                                            htmlFor="amount_paid"
                                            error={!!errors.amount_paid}
                                        >
                                            {data.payment_method === "kasbon"
                                                ? "Jumlah Pembayaran Awal (DP)"
                                                : data.payment_method === "transfer"
                                                ? "Jumlah Transfer Diterima"
                                                : "Jumlah Dibayar"}
                                        </Label>
                                        <Input
                                            type="text"
                                            inputMode="numeric"
                                            name="amount_paid"
                                            value={formatThousands(data.amount_paid)}
                                            onChange={handleAmountPaidChange}
                                            placeholder="0"
                                            error={errors.amount_paid}
                                            className="text-lg font-bold text-slate-800"
                                        />
                                    </div>

                                    {/* Tombol Pecahan Tunai Dinamis */}
                                    <div className="flex flex-wrap gap-2">
                                        {quickAmounts.map((val, index) => (
                                            <Button
                                                key={val}
                                                type="button"
                                                onClick={() =>
                                                    handleChange({
                                                        target: {
                                                            name: "amount_paid",
                                                            value: val,
                                                        },
                                                    })
                                                }
                                                variant={index === 0 ? "primary" : "ghost"}
                                                size="sm"
                                                className={
                                                    index !== 0
                                                        ? "text-slate-600 font-semibold bg-slate-50 border-slate-200"
                                                        : ""
                                                }
                                            >
                                                {index === 0
                                                    ? `${data.payment_method === "transfer" ? "Pas Transfer" : "Uang Pas"} (Rp ${val.toLocaleString("id-ID")})`
                                                    : "Rp " + val.toLocaleString("id-ID")}
                                            </Button>
                                        ))}
                                    </div>

                                    {data.payment_method === "transfer" && (
                                        <div className="mt-2">
                                            <Label htmlFor="transfer_reference">
                                                Referensi Transfer (Opsional)
                                            </Label>
                                            <Input
                                                name="transfer_reference"
                                                value={data.transfer_reference || ""}
                                                onChange={handleChange}
                                                placeholder="Contoh: BCA-TRX-240407-001"
                                            />
                                        </div>
                                    )}

                                    {/* Info Kembalian atau Sisa Hutang */}
                                    {Number(data.amount_paid) > 0 && (
                                        <div className="mt-auto pt-2">
                                            {data.payment_method === "cash" &&
                                                Number(data.amount_paid) >= total && (
                                                    <div className="bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-lg flex justify-between items-center">
                                                        <span className="text-emerald-700 text-sm font-semibold">Kembalian:</span>
                                                        <span className="text-emerald-800 font-bold">
                                                            {formatCurrency(
                                                                Number(data.amount_paid) -
                                                                    total,
                                                            )}
                                                        </span>
                                                    </div>
                                                )}
                                            {data.payment_method === "kasbon" &&
                                                Number(data.amount_paid) < total && (
                                                    <div className="bg-orange-50 border border-orange-100 px-3 py-2 rounded-lg flex justify-between items-center">
                                                        <span className="text-orange-700 text-sm font-semibold">Sisa Hutang:</span>
                                                        <span className="text-orange-800 font-bold">
                                                            {formatCurrency(
                                                                total -
                                                                    Number(data.amount_paid),
                                                            )}
                                                        </span>
                                                    </div>
                                                )}
                                            {isCashPaymentInsufficient && (
                                                <p className="text-red-600 text-xs font-medium mt-1">
                                                    Uang dibayar kurang dari total
                                                    pembayaran.
                                                </p>
                                            )}
                                            {isTransferPaymentInsufficient && (
                                                <p className="text-red-600 text-xs font-medium mt-1">
                                                    Nominal transfer kurang dari total
                                                    pembayaran.
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-100 mt-auto">
                    <Button
                        variant="ghost"
                        className="flex-1 py-3"
                        onClick={onClose}
                    >
                        Batal
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        loading={processing}
                        className="flex-1 py-3 text-lg bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30 shadow-lg border-none"
                    >
                        Proses Pembayaran
                    </Button>
                </div>
            </form>
        </ModalContainer>
    );
}

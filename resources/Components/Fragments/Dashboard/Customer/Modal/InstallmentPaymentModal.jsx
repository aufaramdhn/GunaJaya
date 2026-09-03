import React from "react";
import { Dot } from "lucide-react";

function formatThousands(val) {
    if (val === "" || val === null || val === undefined) return "";
    const n = Number(String(val).replace(/\./g, ""));
    if (isNaN(n)) return "";
    return n.toLocaleString("id-ID");
}
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "@/Components/Elements/Buttons/Button";
import Input from "@/Components/Elements/Inputs/Input";
import { formatCurrency } from "@/Utils/formatters";
import { useInstallmentPaymentForm } from "@/Hooks/Dashboard/Customer/useInstallmentPaymentForm";

const PAYMENT_METHODS = [
    { value: "cash", label: "Tunai" },
    { value: "transfer", label: "Transfer" },
];

export default function InstallmentPaymentModal({
    isOpen,
    installment,
    isProcessing,
    onClose,
    onConfirm,
}) {
    const {
        targetAmount,
        paidAmount,
        remainingAmount,
        paymentMethod,
        setPaymentMethod,
        amountPaid,
        setAmountPaid,
        reference,
        setReference,
        quickAmounts,
        isInvalidAmount,
        isOverPayment,
        handleSubmit,
    } = useInstallmentPaymentForm({
        isOpen,
        installment,
        onConfirm,
    });

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title="Pembayaran Cicilan"
            size="md"
            zIndex="z-[70]"
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="rounded-xl border border-border-200 bg-base-50 px-4 py-3">
                    <p className="text-xs text-text-500">Tagihan Cicilan</p>
                    <p className="text-lg font-bold text-text-800">
                        {formatCurrency(targetAmount)}
                    </p>
                    <p className="text-xs text-text-500 mt-1">
                        Terbayar {formatCurrency(paidAmount)}
                        <Dot size={16} className="inline-block" />
                        Sisa {formatCurrency(remainingAmount)}
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm font-semibold text-text-700">
                        Metode Pembayaran
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {PAYMENT_METHODS.map((method) => (
                            <Button
                                key={method.value}
                                type="button"
                                onClick={() => setPaymentMethod(method.value)}
                                variant="primary"
                                size="sm"
                                className={`py-2! px-3! ${
                                    paymentMethod === method.value
                                        ? ""
                                        : "bg-white! text-text-600! border-border-200! shadow-none hover:bg-base-50! hover:text-primary-700!"
                                }`}
                            >
                                {method.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm font-semibold text-text-700">
                        Nominal Dibayar
                    </p>
                    <Input
                        name="amount_paid"
                        type="text"
                        inputMode="numeric"
                        value={formatThousands(amountPaid)}
                        onChange={(e) => {
                            const raw = e.target.value.replace(/\./g, "").replace(/[^0-9]/g, "");
                            setAmountPaid(raw === "" ? "" : Number(raw));
                        }}
                        placeholder="Masukkan nominal"
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {quickAmounts.map((amount) => (
                            <Button
                                key={amount}
                                type="button"
                                onClick={() => setAmountPaid(amount)}
                                variant="primary"
                                size="sm"
                                className={`px-2! py-2! text-xs ${
                                    Number(amountPaid || 0) === Number(amount)
                                        ? ""
                                        : "bg-white! text-text-600! border-border-200! shadow-none hover:bg-base-50! hover:text-primary-700!"
                                }`}
                            >
                                {formatCurrency(amount)}
                            </Button>
                        ))}
                    </div>
                </div>

                {paymentMethod === "transfer" && (
                    <div className="flex flex-col gap-2">
                        <p className="text-sm font-semibold text-text-700">
                            Referensi Transfer (Opsional)
                        </p>
                        <Input
                            name="reference"
                            value={reference}
                            onChange={(e) => setReference(e.target.value)}
                            placeholder="Contoh: BCA-TRX-240407-001"
                        />
                    </div>
                )}

                {isOverPayment && (
                    <div className="rounded-lg border border-danger-500/20 bg-danger-50 px-3 py-2 text-xs text-danger-700">
                        Nominal bayar melebihi sisa tagihan cicilan.
                    </div>
                )}

                <div className="flex gap-3 pt-2">
                    <Button
                        type="button"
                        variant="ghost"
                        className="flex-1"
                        onClick={onClose}
                    >
                        Batal
                    </Button>
                    <Button
                        type="submit"
                        className="flex-1"
                        disabled={
                            isInvalidAmount || isOverPayment || isProcessing
                        }
                        loading={isProcessing}
                    >
                        Bayar Cicilan
                    </Button>
                </div>
            </form>
        </ModalContainer>
    );
}

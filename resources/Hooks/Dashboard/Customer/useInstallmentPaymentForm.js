import { useEffect, useMemo, useState } from "react";
import { getQuickAmounts } from "@/Utils/paymentHelper";

export const useInstallmentPaymentForm = ({
    isOpen,
    installment,
    onConfirm,
}) => {
    const targetAmount = Number(installment?.total_bill ?? 0);
    const paidAmount = Number(installment?.paid_amount ?? 0);
    const remainingAmount = Math.max(0, targetAmount - paidAmount);

    const [paymentMethod, setPaymentMethod] = useState("cash");
    const [amountPaid, setAmountPaid] = useState(remainingAmount || 0);
    const [reference, setReference] = useState("");

    useEffect(() => {
        if (!isOpen) return;
        setPaymentMethod("cash");
        setAmountPaid(remainingAmount || 0);
        setReference("");
    }, [isOpen, remainingAmount]);

    const quickAmounts = useMemo(
        () => getQuickAmounts(remainingAmount),
        [remainingAmount],
    );

    const paidValue = Number(amountPaid || 0);
    const isInvalidAmount = !paidValue || paidValue <= 0;
    const isOverPayment = paidValue > remainingAmount;

    const handleSubmit = (event) => {
        event.preventDefault();
        if (isInvalidAmount || isOverPayment) return;

        onConfirm({
            installment,
            payment_method: paymentMethod,
            amount_paid: paidValue,
            reference: reference || null,
        });
    };

    return {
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
    };
};

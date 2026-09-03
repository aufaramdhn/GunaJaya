import { useEffect, useMemo } from "react";

export const useDebtDetailState = (debt, debtState) => {
    const { getCustomerDebts, loadCustomerDebts } = debtState;

    useEffect(() => {
        if (debt?.customer_id) {
            loadCustomerDebts(debt.customer_id);
        }
    }, [debt?.customer_id, loadCustomerDebts]);

    const customerDebts = debt?.customer_id
        ? getCustomerDebts(debt.customer_id)
        : [];

    const activeDebt = useMemo(
        () => customerDebts.find((item) => item.id === debt?.id) || debt,
        [customerDebts, debt],
    );

    const totalAmount = Number(activeDebt?.total_amount ?? 0);
    const paidAmount = Number(activeDebt?.paid_amount ?? 0);

    const remainingAmount = Math.max(0, totalAmount - paidAmount);

    const progressPercent =
        totalAmount > 0
            ? Math.min(100, Math.max(0, (paidAmount / totalAmount) * 100))
            : 0;

    const installments = activeDebt?.installments ?? [];

    return {
        activeDebt,
        remainingAmount,
        progressPercent,
        installments,
    };
};

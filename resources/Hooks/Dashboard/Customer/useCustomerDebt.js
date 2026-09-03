import { useState } from "react";
import { router } from "@inertiajs/react";

const normalizeDebt = (debt) => ({
    ...debt,
    total_amount: Number(debt.total_amount ?? 0),
    paid_amount: Number(debt.paid_amount ?? 0),
    total_installments: Number(debt.total_installments ?? 0),
    installments: (debt.installments ?? []).map((inst) => ({
        ...inst,
        total_bill: Number(inst.total_bill ?? 0),
        paid_amount: Number(inst.paid_amount ?? 0),
        payments: (inst.payments ?? []).map((payment) => ({
            ...payment,
            amount: Number(payment.amount ?? 0),
        })),
    })),
});

export const useCustomerDebt = () => {
    const [debtsByCustomer, setDebtsByCustomer] = useState({});
    const [loadingByCustomer, setLoadingByCustomer] = useState({});
    const [isPaying, setIsPaying] = useState(false);

    const getCustomerDebts = (customerId) => debtsByCustomer[customerId] ?? [];
    const isCustomerDebtsLoaded = (customerId) => customerId in debtsByCustomer;
    const isCustomerDebtsLoading = (customerId) =>
        Boolean(loadingByCustomer[customerId]);

    const loadCustomerDebts = async (customerId, { force = false } = {}) => {
        if (!customerId) return [];
        if (!force && isCustomerDebtsLoaded(customerId)) {
            return getCustomerDebts(customerId);
        }

        setLoadingByCustomer((prev) => ({ ...prev, [customerId]: true }));

        try {
            const response = await fetch(
                `/dashboard/customers/${customerId}/debts`,
                {
                    method: "GET",
                    headers: {
                        Accept: "application/json",
                        "X-Requested-With": "XMLHttpRequest",
                    },
                    credentials: "same-origin",
                },
            );

            if (!response.ok) {
                throw new Error("Gagal memuat data hutang pelanggan");
            }

            const payload = await response.json();
            const normalized = Array.isArray(payload)
                ? payload.map(normalizeDebt)
                : [];

            setDebtsByCustomer((prev) => ({
                ...prev,
                [customerId]: normalized,
            }));

            return normalized;
        } catch {
            setDebtsByCustomer((prev) => ({ ...prev, [customerId]: [] }));
            return [];
        } finally {
            setLoadingByCustomer((prev) => ({ ...prev, [customerId]: false }));
        }
    };

    const preloadCustomerDebts = async (customerIds = []) => {
        const ids = [...new Set((customerIds ?? []).filter(Boolean))];
        if (ids.length === 0) return;

        await Promise.all(
            ids.map((id) => {
                if (isCustomerDebtsLoaded(id)) return Promise.resolve();
                return loadCustomerDebts(id);
            }),
        );
    };

    const payInstallment = (
        installmentId,
        customerId,
        paymentPayload = {},
        onSuccess,
    ) => {
        if (!installmentId) return;

        setIsPaying(true);
        router.patch(
            `/dashboard/installments/${installmentId}/pay`,
            paymentPayload,
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: async () => {
                    let refreshedDebts = [];
                    if (customerId) {
                        refreshedDebts = await loadCustomerDebts(customerId, { force: true });
                    }
                    if (onSuccess) onSuccess(refreshedDebts);
                },
                onFinish: () => setIsPaying(false),
            },
        );
    };

    return {
        getCustomerDebts,
        loadCustomerDebts,
        preloadCustomerDebts,
        payInstallment,
        isCustomerDebtsLoaded,
        isCustomerDebtsLoading,
        isPaying,
    };
};

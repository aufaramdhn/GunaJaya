import { useState } from "react";

export const useCustomerTransactions = () => {
    const [transactionsByCustomer, setTransactionsByCustomer] = useState({});
    const [loadingByCustomer, setLoadingByCustomer] = useState({});

    const getCustomerTransactions = (customerId) => transactionsByCustomer[customerId] ?? [];
    const isCustomerTransactionsLoaded = (customerId) => customerId in transactionsByCustomer;
    const isCustomerTransactionsLoading = (customerId) => Boolean(loadingByCustomer[customerId]);

    const loadCustomerTransactions = async (customerId, { force = false } = {}) => {
        if (!customerId) return [];
        if (!force && isCustomerTransactionsLoaded(customerId)) {
            return getCustomerTransactions(customerId);
        }

        setLoadingByCustomer((prev) => ({ ...prev, [customerId]: true }));

        try {
            const response = await fetch(
                `/dashboard/customers/${customerId}/transactions`,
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
                throw new Error("Gagal memuat riwayat transaksi pelanggan");
            }

            const payload = await response.json();
            const normalized = Array.isArray(payload) ? payload : [];

            setTransactionsByCustomer((prev) => ({
                ...prev,
                [customerId]: normalized,
            }));

            return normalized;
        } catch {
            setTransactionsByCustomer((prev) => ({ ...prev, [customerId]: [] }));
            return [];
        } finally {
            setLoadingByCustomer((prev) => ({ ...prev, [customerId]: false }));
        }
    };

    return {
        getCustomerTransactions,
        loadCustomerTransactions,
        isCustomerTransactionsLoaded,
        isCustomerTransactionsLoading,
    };
};

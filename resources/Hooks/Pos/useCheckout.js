import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { printThermalReceipt } from "@/Utils/printHelper";

export const useCheckout = (cart, total, onSuccess) => {
    const [showModal, setShowModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showAmountAlertModal, setShowAmountAlertModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [lastTransaction, setLastTransaction] = useState(null);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        clearErrors,
        setError,
    } = useForm({
        items: [],
        total: 0,
        payment_method: "cash",
        customer_id: "",
        amount_paid: "",
        dp_payment_method: "cash",
        transfer_reference: "",
    });

    const isCashPaymentInsufficient =
        data.payment_method === "cash" &&
        Number(data.amount_paid || 0) < Number(total || 0);

    const isTransferPaymentInsufficient =
        data.payment_method === "transfer" &&
        Number(data.amount_paid || 0) < Number(total || 0);

    const isDirectPaymentInsufficient =
        isCashPaymentInsufficient || isTransferPaymentInsufficient;

    const isAmountPaidInvalid = Number(data.amount_paid || 0) <= 0;

    const openCheckout = () => {
        setData({
            items: cart,
            total,
            payment_method: "cash",
            customer_id: "",
            amount_paid: "",
            dp_payment_method: "cash",
            transfer_reference: "",
        });
        clearErrors();
        setShowAmountAlertModal(false);
        setShowModal(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "payment_method") {
            setData((prev) => ({
                ...prev,
                payment_method: value,
                amount_paid:
                    value === "cash"
                        ? prev.amount_paid
                        : value === "transfer"
                          ? total
                          : 0,
                customer_id: value === "kasbon" ? prev.customer_id : "",
                dp_payment_method:
                    value === "kasbon"
                        ? prev.dp_payment_method || "cash"
                        : "cash",
                transfer_reference:
                    value === "transfer" ? prev.transfer_reference : "",
            }));
            return;
        }

        setData(name, value);

        if (name === "amount_paid" && Number(value || 0) > 0) {
            clearErrors("amount_paid");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isAmountPaidInvalid) {
            setError(
                "amount_paid",
                "Nominal pembayaran wajib diisi lebih dari 0.",
            );
            setShowAmountAlertModal(true);
            return;
        }

        if (isDirectPaymentInsufficient) return;

        post("/pos/transactions", {
            onSuccess: (page) => {
                setShowModal(false);
                const tx = page.props.flash?.transaction;
                setLastTransaction(tx);
                setSuccessMessage(
                    page.props.flash?.success ?? "Transaksi berhasil.",
                );
                setShowSuccessModal(true);
                reset();
                onSuccess?.();

                const autoPrint =
                    localStorage.getItem("pos_auto_print") !== "false";
                if (tx && autoPrint) {
                    const paperSize =
                        localStorage.getItem("pos_paper_size") || "58mm";
                    try {
                        printThermalReceipt(tx, paperSize);
                    } catch (err) {
                        console.error("Gagal mencetak otomatis:", err);
                    }
                }
            },
            onError: () => setShowErrorModal(true),
        });
    };

    const closeErrorModal = () => {
        setShowErrorModal(false);
        clearErrors();
    };
    const closeSuccessModal = () => setShowSuccessModal(false);
    const closeAmountAlertModal = () => setShowAmountAlertModal(false);

    return {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
        showModal,
        setShowModal,
        showSuccessModal,
        setShowSuccessModal,
        closeSuccessModal,
        showErrorModal,
        closeErrorModal,
        showAmountAlertModal,
        closeAmountAlertModal,
        successMessage,
        openCheckout,
        isCashPaymentInsufficient,
        isTransferPaymentInsufficient,
        isDirectPaymentInsufficient,
        isAmountPaidInvalid,
        lastTransaction,
        setLastTransaction,
    };
};

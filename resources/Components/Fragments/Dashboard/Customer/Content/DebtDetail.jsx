import React, { useState } from "react";
import { ArrowLeft, CalendarDays, Wallet, CheckCircle, Dot } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import InstallmentPaymentModal from "@/Components/Fragments/Dashboard/Customer/Modal/InstallmentPaymentModal";
import InstallmentReceiptModal from "@/Components/Fragments/Dashboard/Customer/Modal/InstallmentReceiptModal";
import { useDebtDetailState } from "@/Hooks/Dashboard/Customer/useDebtDetailState";

const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

export default function DebtDetail({ debt, debtState, onClose, customerName = "-" }) {
    const { payInstallment, isPaying } = debtState;
    const [selectedInstallment, setSelectedInstallment] = useState(null);
    const [receiptData, setReceiptData] = useState(null);

    const { activeDebt, remainingAmount, progressPercent, installments } =
        useDebtDetailState(debt, debtState);

    if (!activeDebt) return null;

    const handleConfirmInstallmentPayment = (payload) => {
        if (!payload?.installment?.id) return;

        const debtId = activeDebt.id;
        const debtTitle = activeDebt.title;
        const debtFallbackTotal = activeDebt.total_amount ?? 0;

        payInstallment(
            payload.installment.id,
            activeDebt.customer_id,
            {
                payment_method: payload.payment_method,
                amount_paid: payload.amount_paid,
                reference: payload.reference,
            },
            (refreshedDebts) => {
                const refreshedDebt = (refreshedDebts || []).find(
                    (d) => d.id === debtId,
                );
                const debtTotalAmount = Number(
                    refreshedDebt?.total_amount ?? debtFallbackTotal,
                );
                const debtPaidAmount = Number(refreshedDebt?.paid_amount ?? 0);

                setReceiptData({
                    customerName,
                    debtTitle,
                    installmentOrder: payload.installment.order,
                    amountPaid: payload.amount_paid,
                    debtRemaining: Math.max(0, debtTotalAmount - debtPaidAmount),
                    paymentMethod: payload.payment_method,
                    debtStatus: refreshedDebt?.status ?? "Berjalan",
                    paidAt: new Date(),
                });

                setSelectedInstallment(null);
            },
        );
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header / Navigasi */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="hover:bg-base-200"
                >
                    <ArrowLeft size={20} />
                </Button>
                <div>
                    <h2 className="text-2xl font-bold text-text-900 mb-1">
                        Detail Kasbon
                    </h2>
                    <p className="text-sm text-text-600">
                        {activeDebt.title}
                        <Dot size={16} className="inline-block" />
                        ID: {activeDebt.id}
                    </p>
                </div>
            </div>

            {/* Ringkasan Cards (Top) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Info Update */}
                <Card className="border-border-200!">
                    <Card.Body className="p-5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-text-600 text-xs">
                                Diperbarui
                            </span>
                            <span className="text-text-900 text-xs font-semibold">
                                {activeDebt.last_updated &&
                                !isNaN(
                                    new Date(activeDebt.last_updated).getTime(),
                                )
                                    ? DATE_FORMATTER.format(
                                          new Date(activeDebt.last_updated),
                                      )
                                    : "-"}
                            </span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-border-100">
                            <span className="text-text-600 text-xs">
                                Status
                            </span>
                            <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                    activeDebt.status === "Lunas"
                                        ? "bg-success-50 text-success-700"
                                        : "bg-warning-50 text-warning-700"
                                }`}
                            >
                                {activeDebt.status}
                            </span>
                        </div>
                    </Card.Body>
                </Card>

                {/* Total Hutang */}
                <Card className="border-border-200! relative overflow-hidden">
                    <Card.Body className="p-5">
                        <Wallet
                            size={40}
                            className="absolute right-3 top-3 text-text-100"
                        />
                        <p className="text-text-600 text-xs mb-1 relative z-10">
                            Total Hutang
                        </p>
                        <p className="text-xl font-extrabold text-text-900 relative z-10">
                            {formatCurrency(activeDebt.total_amount)}
                        </p>
                    </Card.Body>
                </Card>

                {/* Sisa Hutang */}
                <Card className="bg-primary-50 border-primary-100!">
                    <Card.Body className="p-5">
                        <p className="text-primary-600/80 text-xs mb-1">
                            Sisa Tagihan
                        </p>
                        <p className="text-lg font-bold text-primary-700">
                            {formatCurrency(
                                activeDebt.total_amount -
                                    activeDebt.paid_amount,
                            )}
                        </p>
                    </Card.Body>
                </Card>
            </div>

            {/* Tabel Cicilan */}
            <Card className="border-border-200! border-t-4 border-t-primary-500! overflow-hidden">
                <div className="px-6 py-5 border-b border-border-100 flex justify-between items-end bg-base-0">
                    <div>
                        <h3 className="text-text-900 font-bold mb-1">
                            Jadwal & Riwayat Cicilan
                        </h3>
                        <p className="text-text-500 text-sm">
                            Total {activeDebt.total_installments} cicilan
                        </p>
                    </div>
                    <div className="w-1/3 min-w-50">
                        <div className="flex justify-end text-xs text-text-600 mb-2 font-medium">
                            <span>{progressPercent.toFixed(0)}% terbayar</span>
                        </div>
                        <div className="w-full bg-base-200 rounded-full h-2">
                            <div
                                className="bg-success-500 h-2 rounded-full transition-all duration-500 shadow-sm"
                                style={{ width: `${progressPercent}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <Table>
                    <Table.Head>
                        <Table.Th>No</Table.Th>
                        <Table.Th>Jatuh Tempo</Table.Th>
                        <Table.Th>Total Tagihan</Table.Th>
                        <Table.Th className="text-center">Status</Table.Th>
                        <Table.Th>Tgl Bayar</Table.Th>
                        <Table.Th className="text-right">Aksi</Table.Th>
                    </Table.Head>
                    <Table.Body>
                        {installments.map((inst) => {
                            const paidAmount = Number(inst.paid_amount ?? 0);
                            const installmentRemainingAmount = Math.max(
                                0,
                                Number(inst.total_bill ?? 0) - paidAmount,
                            );

                            return (
                                <Table.Tr key={inst.id}>
                                    <Table.Td className="text-text-600 font-medium">
                                        #{inst.order}
                                    </Table.Td>
                                    <Table.Td>
                                        <div className="flex items-center gap-2 text-text-700">
                                            <CalendarDays
                                                size={14}
                                                className="text-text-500"
                                            />
                                            {inst.due_date &&
                                            !isNaN(
                                                new Date(
                                                    inst.due_date,
                                                ).getTime(),
                                            )
                                                ? DATE_FORMATTER.format(
                                                      new Date(inst.due_date),
                                                  )
                                                : "-"}
                                        </div>
                                    </Table.Td>
                                    <Table.Td>
                                        <p className="font-bold text-text-900">
                                            {formatCurrency(inst.total_bill)}
                                        </p>
                                        <p className="text-xs text-text-600 mt-1">
                                            Terbayar{" "}
                                            {formatCurrency(paidAmount)}
                                            <Dot
                                                size={16}
                                                className="inline-block"
                                            />{" "}
                                            Sisa{" "}
                                            {formatCurrency(
                                                installmentRemainingAmount,
                                            )}
                                        </p>
                                    </Table.Td>
                                    <Table.Td className="text-center">
                                        <span
                                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex ${
                                                inst.status === "Lunas"
                                                    ? "bg-success-50 text-success-700"
                                                    : "bg-base-100 text-text-700"
                                            }`}
                                        >
                                            {inst.status}
                                        </span>
                                    </Table.Td>
                                    <Table.Td className="text-text-600 text-xs font-medium">
                                        {inst.paid_date &&
                                        !isNaN(
                                            new Date(inst.paid_date).getTime(),
                                        )
                                            ? DATE_FORMATTER.format(
                                                  new Date(inst.paid_date),
                                              )
                                            : "-"}
                                    </Table.Td>
                                    <Table.Td className="text-right">
                                        {inst.status === "Lunas" ? (
                                            <span className="inline-flex items-center gap-1.5 text-success-700 text-xs font-bold">
                                                <CheckCircle size={15} />{" "}
                                                Terbayar
                                            </span>
                                        ) : (
                                            <Button
                                                size="sm"
                                                onClick={() =>
                                                    setSelectedInstallment(inst)
                                                }
                                                className="ml-auto"
                                                disabled={isPaying}
                                            >
                                                Bayar
                                            </Button>
                                        )}
                                    </Table.Td>
                                </Table.Tr>
                            );
                        })}
                    </Table.Body>
                </Table>
            </Card>

            <InstallmentPaymentModal
                isOpen={Boolean(selectedInstallment)}
                installment={selectedInstallment}
                isProcessing={isPaying}
                onClose={() => setSelectedInstallment(null)}
                onConfirm={handleConfirmInstallmentPayment}
            />

            <InstallmentReceiptModal
                isOpen={Boolean(receiptData)}
                onClose={() => setReceiptData(null)}
                receiptData={receiptData}
            />
        </div>
    );
}

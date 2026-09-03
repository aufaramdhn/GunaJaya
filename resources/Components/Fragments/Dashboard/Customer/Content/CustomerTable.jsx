import React, { useEffect, useState } from "react";
import {
    Pencil,
    Trash2,
    ChevronDown,
    ChevronRight,
    AlertTriangle,
    CheckCircle2,
    Minus,
    MapPin,
    Copy,
    Check,
    Phone,
    FileText,
} from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import Pagination from "@/Components/Elements/Common/Pagination";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import InstallmentPaymentModal from "@/Components/Fragments/Dashboard/Customer/Modal/InstallmentPaymentModal";
import InstallmentReceiptModal from "@/Components/Fragments/Dashboard/Customer/Modal/InstallmentReceiptModal";
import TableCheckbox from "@/Components/Elements/Inputs/TableCheckbox";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import { useCustomer } from "@/Hooks/Dashboard/Customer/useCustomer";
import { useDeleteCustomer } from "@/Hooks/Dashboard/Customer/useDeleteCustomer";
import CustomerDebtList from "./CustomerDebtList";
import CustomerTransactionHistory from "./CustomerTransactionHistory";

function CustomerCardSkeleton() {
    return (
        <div className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                <Skeleton className="h-3.5 flex-1" />
                <Skeleton className="h-5 w-16 rounded-full shrink-0" />
            </div>
            <div className="px-4 py-3 flex flex-col gap-2">
                {[0, 1].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                        <Skeleton className="h-3 w-10" />
                        <Skeleton className="h-3 w-32" />
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-1.5 px-4 pb-3 pt-2 border-t border-border-100">
                <Skeleton className="h-7 w-20 rounded-lg" />
                <div className="flex gap-1 ml-auto">
                    <Skeleton className="w-8 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                </div>
            </div>
        </div>
    );
}

function DebtBadge({ customerId, getCustomerDebts, isCustomerDebtsLoaded }) {
    if (!isCustomerDebtsLoaded(customerId)) {
        return (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-base-100 text-text-500">
                <Minus size={9} /> Memuat
            </span>
        );
    }
    const debts = getCustomerDebts(customerId);
    if (debts.length === 0) {
        return (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-base-100 text-text-500">
                <Minus size={9} /> Bersih
            </span>
        );
    }
    const hasPending = debts.some((d) => d.status !== "Lunas");
    return hasPending ? (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-warning-50 text-warning-700">
            <AlertTriangle size={9} /> Berjalan
        </span>
    ) : (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-success-50 text-success-700">
            <CheckCircle2 size={9} /> Lunas
        </span>
    );
}

export default function CustomerTable({ debtState, transactionState, onEdit }) {
    const { customers, links, currentPage, perPage, handlePerPageChange, isAdmin, isLoading } = useCustomer();
    const {
        getCustomerDebts, loadCustomerDebts, preloadCustomerDebts,
        isCustomerDebtsLoaded, isCustomerDebtsLoading, payInstallment, isPaying,
    } = debtState;
    const {
        getCustomerTransactions, loadCustomerTransactions,
        isCustomerTransactionsLoaded, isCustomerTransactionsLoading,
    } = transactionState;
    const { deleteCustomer, bulkDeleteCustomers, isDeleting } = useDeleteCustomer();

    const customerHasPendingDebt = (customerId) =>
        getCustomerDebts(customerId).some((d) => d.status !== "Lunas");

    const [selectedRows, setSelectedRows] = useState([]);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [bulkDeleteModal, setBulkDeleteModal] = useState(false);
    const [expandedRow, setExpandedRow] = useState(null);
    const [addressModal, setAddressModal] = useState({ show: false, customer: null });
    const [copied, setCopied] = useState(false);
    const [selectedInstallment, setSelectedInstallment] = useState(null);
    const [activeDebtForPayment, setActiveDebtForPayment] = useState(null);
    const [receiptData, setReceiptData] = useState(null);

    const handleCopyAddress = (address) => {
        if (!address) return;
        navigator.clipboard.writeText(address).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    useEffect(() => {
        const customerIds = new Set((customers || []).map((c) => c.id));
        setSelectedRows((prev) => prev.filter((id) => customerIds.has(id)));
    }, [customers]);

    useEffect(() => {
        if (!customers?.length) return;
        preloadCustomerDebts(customers.map((c) => c.id));
    }, [customers]);

    const handleSelectAll = (e) => {
        if (e.target.checked) setSelectedRows(customers?.map((i) => i.id) || []);
        else setSelectedRows([]);
    };

    const handleSelectRow = (id) => {
        setSelectedRows((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
    };

    const toggleRow = (id) => {
        setExpandedRow((prev) => {
            const next = prev === id ? null : id;
            if (next) {
                if (!isCustomerDebtsLoaded(next)) loadCustomerDebts(next);
                if (!customerHasPendingDebt(next) && !isCustomerTransactionsLoaded(next)) {
                    loadCustomerTransactions(next);
                }
            }
            return next;
        });
    };

    const handleBulkDelete = () => {
        if (selectedRows.length > 0) {
            bulkDeleteCustomers(selectedRows, () => {
                setBulkDeleteModal(false);
                setSelectedRows([]);
            });
        }
    };

    const handlePayInstallment = (installment, debt) => {
        setSelectedInstallment(installment);
        setActiveDebtForPayment(debt);
    };

    const handleConfirmPayment = (payload) => {
        if (!payload?.installment?.id || !activeDebtForPayment) return;
        const customerId = activeDebtForPayment.customer_id ?? expandedRow;
        const customerName = customers.find((c) => c.id === customerId)?.name || "-";
        const debtId = activeDebtForPayment.id;
        const debtTitle = activeDebtForPayment.title;
        const debtFallbackTotal = activeDebtForPayment.total_amount ?? 0;

        payInstallment(
            payload.installment.id,
            customerId,
            { payment_method: payload.payment_method, amount_paid: payload.amount_paid, reference: payload.reference },
            (refreshedDebts) => {
                const refreshedDebt = (refreshedDebts || []).find((d) => d.id === debtId);
                const debtTotalAmount = Number(refreshedDebt?.total_amount ?? debtFallbackTotal);
                const debtPaidAmount = Number(refreshedDebt?.paid_amount ?? 0);
                setReceiptData({
                    customerName, debtTitle,
                    installmentOrder: payload.installment.order,
                    amountPaid: payload.amount_paid,
                    debtRemaining: Math.max(0, debtTotalAmount - debtPaidAmount),
                    paymentMethod: payload.payment_method,
                    debtStatus: refreshedDebt?.status ?? "Berjalan",
                    paidAt: new Date(),
                });
                setSelectedInstallment(null);
                setActiveDebtForPayment(null);
            },
        );
    };

    return (
        <>
            <ConfirmModal
                isOpen={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={() => {
                    if (deleteModal.item) {
                        deleteCustomer(deleteModal.item.id, () => {
                            setSelectedRows((prev) => prev.filter((id) => id !== deleteModal.item.id));
                            setDeleteModal({ show: false, item: null });
                        });
                    }
                }}
                title="Hapus Pelanggan"
                message={deleteModal.item ? `Apakah Anda yakin ingin menghapus permanen data pelanggan "${deleteModal.item.name}"?` : ""}
                confirmText="Ya, Hapus"
                loading={isDeleting}
                variant="danger"
            />
            <ConfirmModal
                isOpen={bulkDeleteModal}
                onClose={() => setBulkDeleteModal(false)}
                onConfirm={handleBulkDelete}
                title="Hapus Pelanggan Terpilih"
                message={`Anda akan menghapus permanen ${selectedRows.length} data pelanggan. Aksi ini tidak dapat dibatalkan.`}
                confirmText={`Ya, Hapus ${selectedRows.length} Pelanggan`}
                loading={isDeleting}
                variant="danger"
            />

            <Card className="overflow-hidden">
                {isAdmin && selectedRows.length > 0 && (
                    <div className="bg-info-50 border-b border-border-100 px-5 py-3 flex items-center justify-between">
                        <span className="text-info-700 text-sm font-semibold">{selectedRows.length} pelanggan dipilih</span>
                        <div className="flex items-center gap-2">
                            <Button type="button" variant="ghost" size="sm" onClick={() => setSelectedRows([])}>
                                Batal
                            </Button>
                            <Button variant="danger-ghost" size="sm" onClick={() => setBulkDeleteModal(true)}>
                                <Trash2 size={14} /> Hapus Terpilih
                            </Button>
                        </div>
                    </div>
                )}

                {/* ── Mobile cards (< sm) ── */}
                <div className="min-[1080px]:hidden">
                    {isAdmin && !isLoading && !!customers?.length && (
                        <div className="flex items-center gap-3 px-4 pt-3 pb-2 border-b border-border-100">
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                                <TableCheckbox
                                    checked={customers?.length > 0 && selectedRows.length === customers.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < (customers?.length ?? 0)}
                                    onChange={handleSelectAll}
                                />
                                <span className="text-sm font-medium text-text-700">Pilih Semua</span>
                            </label>
                        </div>
                    )}
                    <div className="flex flex-col gap-3 p-3">
                    {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => <CustomerCardSkeleton key={i} />)
                    ) : !customers?.length ? (
                        <p className="px-5 py-10 text-center text-sm text-text-400">Tidak ada data pelanggan</p>
                    ) : (
                        customers.map((customer) => (
                            <div key={customer.id} className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
                                {/* Header */}
                                <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                                    {isAdmin && (
                                        <TableCheckbox
                                            checked={selectedRows.includes(customer.id)}
                                            onChange={() => handleSelectRow(customer.id)}
                                        />
                                    )}
                                    <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shrink-0">
                                        <span className="text-white font-bold text-base">
                                            {customer.name ? customer.name.charAt(0).toUpperCase() : "?"}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-text-900 text-sm leading-tight">{customer.name}</p>
                                    </div>
                                    <DebtBadge
                                        customerId={customer.id}
                                        getCustomerDebts={getCustomerDebts}
                                        isCustomerDebtsLoaded={isCustomerDebtsLoaded}
                                    />
                                </div>

                                {/* Key-value rows */}
                                <div className="px-4 py-3 flex flex-col gap-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-text-400">No HP</span>
                                        <span className="font-medium text-text-700">{customer.phone || "-"}</span>
                                    </div>
                                    <div className="flex items-start justify-between text-xs gap-3">
                                        <span className="text-text-400 shrink-0">Alamat</span>
                                        {customer.address ? (
                                            <button
                                                type="button"
                                                onClick={() => setAddressModal({ show: true, customer })}
                                                className="font-medium text-primary-700 underline decoration-dotted underline-offset-2 text-right line-clamp-1"
                                            >
                                                {customer.address}
                                            </button>
                                        ) : (
                                            <span className="text-text-400">-</span>
                                        )}
                                    </div>
                                    {customer.notes && (
                                        <div className="flex items-start justify-between text-xs gap-3">
                                            <span className="text-text-400 shrink-0">Catatan</span>
                                            <span className="font-medium text-text-700 text-right line-clamp-1">{customer.notes}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1.5 px-4 pb-3 pt-2 border-t border-border-100">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="text-xs h-7 px-2.5 gap-1"
                                        onClick={() => toggleRow(customer.id)}
                                    >
                                        {expandedRow === customer.id ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                                        Hutang
                                    </Button>
                                    <div className="flex gap-1 ml-auto">
                                        <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(customer)}>
                                            <Pencil size={14} />
                                        </Button>
                                        {isAdmin && (
                                            <Button size="icon" variant="icon-danger" title="Hapus" onClick={() => setDeleteModal({ show: true, item: customer })}>
                                                <Trash2 size={14} />
                                            </Button>
                                        )}
                                    </div>
                                </div>

                                {/* Expanded: cicilan (kalau ada kasbon berjalan) atau riwayat transaksi (kalau lunas/bersih) */}
                                {expandedRow === customer.id && (
                                    <div className="border-t border-border-100 bg-base-50">
                                        {customerHasPendingDebt(customer.id) ? (
                                            <CustomerDebtList
                                                customerId={customer.id}
                                                debts={getCustomerDebts(customer.id)}
                                                isLoading={isCustomerDebtsLoading(customer.id)}
                                                onPayInstallment={handlePayInstallment}
                                                isPaying={isPaying}
                                            />
                                        ) : (
                                            <CustomerTransactionHistory
                                                transactions={getCustomerTransactions(customer.id)}
                                                isLoading={isCustomerTransactionsLoading(customer.id)}
                                            />
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                    </div>
                </div>

                {/* ── Desktop table (≥ sm) ── */}
                <div className="hidden min-[1080px]:block">
                    <Table>
                        <Table.Head>
                            <Table.Th className="w-8 px-2"></Table.Th>
                            <Table.Th className="w-10 px-2">
                                <TableCheckbox
                                    checked={customers?.length > 0 && selectedRows.length === customers.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < (customers?.length ?? 0)}
                                    onChange={handleSelectAll}
                                />
                            </Table.Th>
                            <Table.Th className="w-12 text-center">No</Table.Th>
                            <Table.Th>Nama</Table.Th>
                            <Table.Th>No HP</Table.Th>
                            <Table.Th>Alamat</Table.Th>
                            <Table.Th>Catatan</Table.Th>
                            <Table.Th className="text-center">Status Hutang</Table.Th>
                            <Table.Th className="text-center">Aksi</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <Table.Tr key={i}>
                                        <Table.Td className="px-2 w-8"><Skeleton className="w-6 h-6 rounded-md" /></Table.Td>
                                        <Table.Td className="px-2"><Skeleton className="w-4 h-4 rounded" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-4 w-5 mx-auto" /></Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                                                <Skeleton className="h-4 w-28" />
                                            </div>
                                        </Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-24" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-32" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-24" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-5 w-16 rounded-full mx-auto" /></Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center justify-center gap-2">
                                                <Skeleton className="w-8 h-8 rounded-lg" />
                                                <Skeleton className="w-8 h-8 rounded-lg" />
                                            </div>
                                        </Table.Td>
                                    </Table.Tr>
                                ))
                            ) : !customers?.length ? (
                                <Table.Empty colSpan={9} message="Tidak ada data pelanggan" />
                            ) : (
                                customers?.map((customer, index) => (
                                    <React.Fragment key={customer.id}>
                                        <Table.Tr
                                            onClick={() => toggleRow(customer.id)}
                                            className={`${selectedRows.includes(customer.id) ? "bg-base-50/70" : ""} ${expandedRow === customer.id ? "bg-base-50 border-b-transparent" : "cursor-pointer"}`}
                                        >
                                            <Table.Td className="px-2 w-8">
                                                <button
                                                    type="button"
                                                    className="w-6 h-6 flex items-center justify-center p-0 rounded-md bg-base-100 hover:bg-base-200 text-text-500 focus:outline-none transition-colors shrink-0"
                                                >
                                                    {expandedRow === customer.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                                </button>
                                            </Table.Td>
                                            <Table.Td className="px-2">
                                                <TableCheckbox
                                                    checked={selectedRows.includes(customer.id)}
                                                    onChange={(e) => { e.stopPropagation(); handleSelectRow(customer.id); }}
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                            </Table.Td>
                                            <Table.Td className="text-center font-medium text-text-500">
                                                {(currentPage - 1) * perPage + index + 1}
                                            </Table.Td>
                                            <Table.Td>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-primary-600/10 flex items-center justify-center shrink-0">
                                                        <span className="text-primary-600 font-bold text-xs">
                                                            {customer.name ? customer.name.charAt(0).toUpperCase() : "?"}
                                                        </span>
                                                    </div>
                                                    <span className="font-medium text-text-700">{customer.name}</span>
                                                </div>
                                            </Table.Td>
                                            <Table.Td className="text-text-500">{customer.phone || "-"}</Table.Td>
                                            <Table.Td className="max-w-50">
                                                {customer.address ? (
                                                    <button
                                                        type="button"
                                                        title="Lihat alamat lengkap"
                                                        onClick={(e) => { e.stopPropagation(); setAddressModal({ show: true, customer }); }}
                                                        className="group/addr inline-flex items-center gap-1.5 max-w-full text-text-500 hover:text-primary-700 transition-colors cursor-pointer"
                                                    >
                                                        <MapPin size={14} className="shrink-0 text-text-400 group-hover/addr:text-primary-600" />
                                                        <span className="min-w-0 line-clamp-1 underline decoration-dotted decoration-border-400 underline-offset-2 group-hover/addr:decoration-primary-400">
                                                            {customer.address}
                                                        </span>
                                                    </button>
                                                ) : (
                                                    <span className="text-text-400">-</span>
                                                )}
                                            </Table.Td>
                                            <Table.Td className="text-text-400 max-w-45">
                                                <span className="line-clamp-1">{customer.notes || "-"}</span>
                                            </Table.Td>
                                            <Table.Td className="text-center">
                                                {(() => {
                                                    const customerDebts = getCustomerDebts(customer.id);
                                                    if (!isCustomerDebtsLoaded(customer.id)) {
                                                        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-base-100 text-text-500"><Minus size={10} /> Memuat...</span>;
                                                    }
                                                    if (customerDebts.length === 0) {
                                                        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-base-100 text-text-500"><Minus size={10} /> Bersih</span>;
                                                    }
                                                    const hasPending = customerDebts.some((d) => d.status !== "Lunas");
                                                    return hasPending ? (
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-warning-50 text-warning-700"><AlertTriangle size={10} /> Berjalan</span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-success-50 text-success-700"><CheckCircle2 size={10} /> Lunas</span>
                                                    );
                                                })()}
                                            </Table.Td>
                                            <Table.Td className="text-center" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button size="icon" variant="icon-primary" title="Edit" onClick={(e) => { e.stopPropagation(); onEdit(customer); }}>
                                                        <Pencil size={15} />
                                                    </Button>
                                                    {isAdmin && (
                                                        <Button size="icon" variant="icon-danger" title="Hapus" onClick={(e) => { e.stopPropagation(); setDeleteModal({ show: true, item: customer }); }}>
                                                            <Trash2 size={15} />
                                                        </Button>
                                                    )}
                                                </div>
                                            </Table.Td>
                                        </Table.Tr>
                                        {expandedRow === customer.id && (
                                            <Table.Tr className="bg-base-50">
                                                <Table.Td colSpan={9} className="p-0! border-b border-border-100">
                                                    {customerHasPendingDebt(customer.id) ? (
                                                        <CustomerDebtList
                                                            customerId={customer.id}
                                                            debts={getCustomerDebts(customer.id)}
                                                            isLoading={isCustomerDebtsLoading(customer.id)}
                                                            onPayInstallment={handlePayInstallment}
                                                            isPaying={isPaying}
                                                        />
                                                    ) : (
                                                        <CustomerTransactionHistory
                                                            transactions={getCustomerTransactions(customer.id)}
                                                            isLoading={isCustomerTransactionsLoading(customer.id)}
                                                        />
                                                    )}
                                                </Table.Td>
                                            </Table.Tr>
                                        )}
                                    </React.Fragment>
                                ))
                            )}
                        </Table.Body>
                    </Table>
                </div>

                <Pagination links={links} perPage={perPage} onPerPageChange={handlePerPageChange} />
            </Card>

            <InstallmentPaymentModal
                isOpen={Boolean(selectedInstallment)}
                installment={selectedInstallment}
                isProcessing={isPaying}
                onClose={() => { setSelectedInstallment(null); setActiveDebtForPayment(null); }}
                onConfirm={handleConfirmPayment}
            />
            <InstallmentReceiptModal
                isOpen={Boolean(receiptData)}
                onClose={() => setReceiptData(null)}
                receiptData={receiptData}
            />

            <ModalContainer
                isOpen={addressModal.show}
                onClose={() => setAddressModal({ show: false, customer: null })}
                title="Alamat Pelanggan"
                size="md"
            >
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center shrink-0">
                            <span className="text-primary-600 font-bold text-sm">
                                {addressModal.customer?.name ? addressModal.customer.name.charAt(0).toUpperCase() : "?"}
                            </span>
                        </div>
                        <div className="min-w-0">
                            <p className="font-semibold text-text-800 truncate">{addressModal.customer?.name || "-"}</p>
                            <p className="text-xs text-text-500">{addressModal.customer?.phone || "Tanpa nomor HP"}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => handleCopyAddress(addressModal.customer?.address)}
                        title={copied ? "" : "Klik untuk menyalin alamat"}
                        className="w-full relative flex items-start gap-2.5 rounded-xl bg-base-50 border border-border-100 p-4 hover:bg-base-100 transition-colors text-left group"
                    >
                        {copied && (
                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-text-900 text-base-0 text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
                                Sudah tersalin
                                <span
                                    className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                                    style={{ borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "5px solid var(--color-text-900)" }}
                                />
                            </span>
                        )}
                        <MapPin size={18} className="text-primary-600 shrink-0 mt-0.5" />
                        <p className="flex-1 text-sm text-text-700 leading-relaxed whitespace-pre-line">
                            {addressModal.customer?.address || "-"}
                        </p>
                        {addressModal.customer?.address && (
                            <span className="shrink-0 p-1.5 rounded-lg text-text-400 group-hover:text-text-700 mt-0.5 transition-colors">
                                {copied ? <Check size={15} className="text-success-700" /> : <Copy size={15} />}
                            </span>
                        )}
                    </button>
                </div>
            </ModalContainer>
        </>
    );
}

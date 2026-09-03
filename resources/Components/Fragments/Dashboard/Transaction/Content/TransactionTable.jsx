import React, { useState } from "react";
import { Eye, Clock, User, Users, CreditCard, ShoppingBag } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import Pagination from "@/Components/Elements/Common/Pagination";
import TransactionDetailModal from "../Modal/TransactionDetailModal";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import { useTransaction } from "@/Hooks/Dashboard/Transaction/useTransaction";
import { formatCurrency } from "@/Utils/formatters";

function TransactionCardSkeleton() {
    return (
        <div className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-base-50 border-b border-border-100">
                <div>
                    <Skeleton className="h-4 w-14 mb-1.5" />
                    <Skeleton className="h-3 w-10" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <div className="px-4 py-3 flex flex-col gap-2">
                {[0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-3 w-24" />
                    </div>
                ))}
            </div>
            <div className="flex items-center justify-between px-4 pb-3 pt-2 border-t border-border-100">
                <div>
                    <Skeleton className="h-3 w-8 mb-1.5" />
                    <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="w-8 h-8 rounded-lg" />
            </div>
        </div>
    );
}

const METHOD = {
    cash:     { label: "Tunai",    cls: "bg-success-50 text-success-700" },
    transfer: { label: "Transfer", cls: "bg-info-50 text-info-700" },
    kasbon:   { label: "Kasbon",   cls: "bg-warning-50 text-warning-700" },
};

const timeFmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });
const dateFmt = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const fmtTime = (v) => { if (!v) return "-"; const d = new Date(v); return isNaN(d.getTime()) ? "-" : timeFmt.format(d); };
const dateKey = (v) => { const d = new Date(v); return isNaN(d.getTime()) ? "" : d.toDateString(); };
const fmtDateLabel = (v) => { const d = new Date(v); return isNaN(d.getTime()) ? "" : dateFmt.format(d); };
const invoiceNo = (id) => `#${String(id).padStart(5, "0")}`;

export default function TransactionTable() {
    const { transactions, links, perPage, handlePerPageChange, isAdmin, isLoading } = useTransaction();
    const [detail, setDetail] = useState(null);

    const colSpan = isAdmin ? 9 : 8;
    let lastDate = null;

    // Group transactions by date for mobile cards
    const grouped = [];
    let currentGroup = null;
    (transactions || []).forEach((trx) => {
        const dk = dateKey(trx.created_at);
        if (dk !== currentGroup?.key) {
            currentGroup = { key: dk, label: fmtDateLabel(trx.created_at), items: [] };
            grouped.push(currentGroup);
        }
        currentGroup.items.push(trx);
    });

    return (
        <>
            <Card className="overflow-hidden">
                {/* ── Mobile cards (< sm) ── */}
                <div className="min-[1080px]:hidden">
                    {isLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                            {Array.from({ length: 6 }).map((_, i) => <TransactionCardSkeleton key={i} />)}
                        </div>
                    ) : !transactions?.length ? (
                        <p className="px-5 py-10 text-center text-sm text-text-400">Belum ada transaksi pada periode ini</p>
                    ) : (
                        grouped.map((group) => (
                            <div key={group.key} className="px-3 pt-3 last:pb-3">
                                {/* Date group header */}
                                <p className="text-[11px] font-bold uppercase tracking-wider text-text-400 px-1 mb-3">{group.label}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {group.items.map((trx) => {
                                    const method = METHOD[trx.payment_method] ?? { label: trx.payment_method ?? "-", cls: "bg-base-100 text-text-600" };
                                    const itemCount = trx.items?.length ?? trx.items_count ?? 0;
                                    return (
                                        <div key={trx.id} className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
                                            {/* Header */}
                                            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-base-50 border-b border-border-100">
                                                <div>
                                                    <p className="font-bold text-text-900 text-sm">{invoiceNo(trx.id)}</p>
                                                    <div className="flex items-center gap-1 text-text-400 text-xs mt-0.5">
                                                        <Clock size={11} />
                                                        <span>{fmtTime(trx.created_at)}</span>
                                                    </div>
                                                </div>
                                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${method.cls}`}>{method.label}</span>
                                            </div>

                                            {/* Key-value rows */}
                                            <div className="px-4 py-3 flex flex-col gap-2">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-text-400">Kasir</span>
                                                    <span className="font-medium text-text-700">{trx.user?.name || "-"}</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-text-400">Pelanggan</span>
                                                    <span className="font-medium text-text-700">{trx.customer?.name || "Umum"}</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-text-400">Jumlah Item</span>
                                                    <span className="font-medium text-text-700">{itemCount} item</span>
                                                </div>
                                            </div>

                                            {/* Total + action */}
                                            <div className="flex items-center justify-between px-4 pb-3 pt-2 border-t border-border-100">
                                                <div>
                                                    <p className="text-xs text-text-400">Total</p>
                                                    <p className="font-bold text-text-900 text-sm">{formatCurrency(trx.total ?? 0)}</p>
                                                    {isAdmin && trx.profit != null && (
                                                        <p className="text-xs text-success-700 font-medium">+{formatCurrency(trx.profit)}</p>
                                                    )}
                                                </div>
                                                <Button size="icon" variant="icon-primary" title="Lihat detail" onClick={() => setDetail(trx)}>
                                                    <Eye size={15} />
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* ── Desktop table (≥ sm) ── */}
                <div className="hidden min-[1080px]:block">
                    <Table>
                        <Table.Head>
                            <Table.Th>Waktu</Table.Th>
                            <Table.Th>Invoice</Table.Th>
                            <Table.Th>Kasir</Table.Th>
                            <Table.Th>Pelanggan</Table.Th>
                            <Table.Th className="text-center">Item</Table.Th>
                            <Table.Th className="text-center">Metode</Table.Th>
                            <Table.Th className="text-right">Total</Table.Th>
                            {isAdmin && <Table.Th className="text-right">Laba</Table.Th>}
                            <Table.Th className="text-center">Aksi</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {isLoading ? (
                                Array.from({ length: 8 }).map((_, i) => (
                                    <Table.Tr key={i}>
                                        <Table.Td><Skeleton className="h-4 w-12" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-14" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-24" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-24" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-4 w-6 mx-auto" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-5 w-16 rounded-full mx-auto" /></Table.Td>
                                        <Table.Td className="text-right"><Skeleton className="h-4 w-20 ml-auto" /></Table.Td>
                                        {isAdmin && <Table.Td className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></Table.Td>}
                                        <Table.Td><div className="flex justify-center"><Skeleton className="w-8 h-8 rounded-lg" /></div></Table.Td>
                                    </Table.Tr>
                                ))
                            ) : !transactions?.length ? (
                                <Table.Empty colSpan={colSpan} message="Belum ada transaksi pada periode ini" />
                            ) : (
                                (() => {
                                    let lastDateDesk = null;
                                    return transactions.map((trx) => {
                                        const dk = dateKey(trx.created_at);
                                        const showDateHeader = dk !== lastDateDesk;
                                        lastDateDesk = dk;
                                        const method = METHOD[trx.payment_method] ?? { label: trx.payment_method ?? "-", cls: "bg-base-100 text-text-600" };
                                        const itemCount = trx.items?.length ?? trx.items_count ?? 0;
                                        return (
                                            <React.Fragment key={trx.id}>
                                                {showDateHeader && (
                                                    <tr className="bg-base-50/60">
                                                        <td colSpan={colSpan} className="px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-text-400">
                                                            {fmtDateLabel(trx.created_at)}
                                                        </td>
                                                    </tr>
                                                )}
                                                <Table.Tr>
                                                    <Table.Td className="text-text-500 tabular-nums">{fmtTime(trx.created_at)}</Table.Td>
                                                    <Table.Td className="font-semibold text-text-700 tabular-nums">{invoiceNo(trx.id)}</Table.Td>
                                                    <Table.Td className="text-text-600">{trx.user?.name || "-"}</Table.Td>
                                                    <Table.Td className="text-text-600">
                                                        {trx.customer?.name || <span className="text-text-400">Umum</span>}
                                                    </Table.Td>
                                                    <Table.Td className="text-center text-text-500 tabular-nums">{itemCount}</Table.Td>
                                                    <Table.Td className="text-center">
                                                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${method.cls}`}>{method.label}</span>
                                                    </Table.Td>
                                                    <Table.Td className="text-right font-semibold text-text-800 tabular-nums">{formatCurrency(trx.total ?? 0)}</Table.Td>
                                                    {isAdmin && (
                                                        <Table.Td className="text-right text-success-700 font-medium tabular-nums">
                                                            {trx.profit != null ? formatCurrency(trx.profit) : "—"}
                                                        </Table.Td>
                                                    )}
                                                    <Table.Td>
                                                        <div className="flex justify-center">
                                                            <Button size="icon" variant="icon-primary" title="Lihat detail" onClick={() => setDetail(trx)}>
                                                                <Eye size={15} />
                                                            </Button>
                                                        </div>
                                                    </Table.Td>
                                                </Table.Tr>
                                            </React.Fragment>
                                        );
                                    });
                                })()
                            )}
                        </Table.Body>
                    </Table>
                </div>

                <Pagination links={links} perPage={perPage} onPerPageChange={handlePerPageChange} />
            </Card>

            <TransactionDetailModal isOpen={Boolean(detail)} onClose={() => setDetail(null)} transaction={detail} />
        </>
    );
}

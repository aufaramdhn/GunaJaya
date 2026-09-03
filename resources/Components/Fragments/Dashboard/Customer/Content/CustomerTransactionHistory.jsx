import React, { useState, useEffect } from "react";
import { Clock, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import Table from "@/Components/Elements/Common/Table";
import { formatCurrency } from "@/Utils/formatters";

const MOBILE_PAGE_SIZE = 3;
const DESKTOP_PAGE_SIZE = 5;
const DESKTOP_BREAKPOINT = 1080;

const METHOD = {
    cash:     { label: "Tunai",    cls: "bg-success-50 text-success-700" },
    transfer: { label: "Transfer", cls: "bg-info-50 text-info-700" },
    kasbon:   { label: "Kasbon",   cls: "bg-warning-50 text-warning-700" },
};

const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" });
const timeFmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });

const fmtDate = (v) => { const d = new Date(v); return isNaN(d.getTime()) ? "-" : dateFmt.format(d); };
const fmtTime = (v) => { const d = new Date(v); return isNaN(d.getTime()) ? "-" : timeFmt.format(d); };
const invoiceNo = (id) => `#${String(id).padStart(5, "0")}`;

export default function CustomerTransactionHistory({ transactions, isLoading }) {
    const [page, setPage] = useState(1);
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== "undefined" && window.innerWidth < DESKTOP_BREAKPOINT
    );

    useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${DESKTOP_BREAKPOINT - 1}px)`);
        const handleChange = (e) => setIsMobile(e.matches);
        mql.addEventListener("change", handleChange);
        return () => mql.removeEventListener("change", handleChange);
    }, []);

    useEffect(() => {
        setPage(1);
    }, [transactions, isMobile]);

    if (isLoading) {
        return (
            <div className="p-8 text-center text-text-400 bg-base-50/50">
                <p>Memuat riwayat transaksi pelanggan...</p>
            </div>
        );
    }

    if (!transactions || transactions.length === 0) {
        return (
            <div className="p-8 text-center text-text-400 bg-base-50/50">
                <p>Belum ada riwayat transaksi untuk pelanggan ini.</p>
            </div>
        );
    }

    const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;
    const totalPages = Math.ceil(transactions.length / pageSize);
    const pageTransactions = transactions.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className="bg-base-50 border-t border-border-100">
            <div className="px-6 py-4 flex items-center gap-3">
                <h4 className="text-sm font-bold text-text-800 tracking-wide uppercase">
                    Riwayat Transaksi
                </h4>
                <div className="flex flex-col items-center justify-center min-w-13 px-2.5 py-1 rounded-lg bg-base-100">
                    <span className="text-sm font-bold text-text-800 leading-none">
                        {transactions.length}
                    </span>
                    <span className="text-[9px] font-semibold text-text-500 uppercase tracking-wide mt-1">
                        Total
                    </span>
                </div>
            </div>

            <div className="px-6 pb-5 flex flex-col gap-3">
                {/* Card list — mobile & tablet (< 1080px) */}
                <div className="min-[1080px]:hidden flex flex-col gap-3">
                    {pageTransactions.map((trx) => {
                        const method = METHOD[trx.payment_method] ?? { label: trx.payment_method ?? "-", cls: "bg-base-100 text-text-600" };
                        const itemCount = trx.items?.length ?? 0;

                        return (
                            <div key={trx.id} className="rounded-lg border border-border-200 bg-white p-4 flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="font-bold text-text-900 text-sm">{invoiceNo(trx.id)}</p>
                                        <div className="flex items-center gap-1.5 text-text-400 text-xs mt-0.5">
                                            <Clock size={12} />
                                            {fmtDate(trx.created_at)} · {fmtTime(trx.created_at)}
                                        </div>
                                    </div>
                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${method.cls}`}>{method.label}</span>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-text-400 flex items-center gap-1.5">
                                        <ShoppingBag size={13} /> Jumlah Item
                                    </span>
                                    <span className="font-medium text-text-700">{itemCount} item</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-text-400">Kasir</span>
                                    <span className="font-medium text-text-700">{trx.user?.name || "-"}</span>
                                </div>

                                <div className="pt-2 border-t border-border-100">
                                    <p className="text-xs text-text-400">Total</p>
                                    <p className="font-bold text-text-900">{formatCurrency(trx.total ?? 0)}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Table — desktop (>= 1080px) */}
                <div className="hidden min-[1080px]:block rounded-lg border border-border-200 overflow-hidden bg-white">
                    <Table>
                        <Table.Head>
                            <Table.Th>Waktu</Table.Th>
                            <Table.Th>Invoice</Table.Th>
                            <Table.Th>Kasir</Table.Th>
                            <Table.Th className="text-center">Item</Table.Th>
                            <Table.Th className="text-center">Metode</Table.Th>
                            <Table.Th className="text-right">Total</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {pageTransactions.map((trx) => {
                                const method = METHOD[trx.payment_method] ?? { label: trx.payment_method ?? "-", cls: "bg-base-100 text-text-600" };
                                const itemCount = trx.items?.length ?? 0;

                                return (
                                    <Table.Tr key={trx.id}>
                                        <Table.Td className="text-text-500 tabular-nums">
                                            {fmtDate(trx.created_at)} · {fmtTime(trx.created_at)}
                                        </Table.Td>
                                        <Table.Td className="font-semibold text-text-700 tabular-nums">{invoiceNo(trx.id)}</Table.Td>
                                        <Table.Td className="text-text-600">{trx.user?.name || "-"}</Table.Td>
                                        <Table.Td className="text-center text-text-500 tabular-nums">{itemCount}</Table.Td>
                                        <Table.Td className="text-center">
                                            <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${method.cls}`}>{method.label}</span>
                                        </Table.Td>
                                        <Table.Td className="text-right font-semibold text-text-800 tabular-nums">{formatCurrency(trx.total ?? 0)}</Table.Td>
                                    </Table.Tr>
                                );
                            })}
                        </Table.Body>
                    </Table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-text-500">
                            Halaman {page} dari {totalPages}
                        </span>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border-200 bg-white text-text-600 hover:bg-primary-50 hover:border-primary-500/50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-border-200 transition-colors"
                            >
                                <ChevronLeft size={15} />
                            </button>
                            <button
                                type="button"
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border-200 bg-white text-text-600 hover:bg-primary-50 hover:border-primary-500/50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-border-200 transition-colors"
                            >
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

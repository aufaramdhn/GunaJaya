import React, { useEffect, useMemo, useState } from "react";
import {
    Dot,
    CalendarDays,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import Select from "@/Components/Elements/Inputs/Select";

const PER_PAGE_MOBILE = 2;
const PER_PAGE_DESKTOP = 5;
const DESKTOP_QUERY = "(min-width: 1080px)";

const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

function formatDate(dateStr) {
    if (!dateStr || isNaN(new Date(dateStr).getTime())) return "-";
    return DATE_FORMATTER.format(new Date(dateStr));
}

export default function CustomerDebtList({
    customerId,
    debts,
    isLoading,
    onPayInstallment,
    isPaying,
}) {
    const [statusFilter, setStatusFilter] = useState("belum_lunas");
    const [page, setPage] = useState(1);
    const [isDesktop, setIsDesktop] = useState(() =>
        typeof window !== "undefined" ? window.matchMedia(DESKTOP_QUERY).matches : false,
    );

    useEffect(() => {
        const mql = window.matchMedia(DESKTOP_QUERY);
        const handler = (e) => setIsDesktop(e.matches);
        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, []);

    const perPage = isDesktop ? PER_PAGE_DESKTOP : PER_PAGE_MOBILE;

    // Flatten semua installment dari semua debt jadi satu array
    const allInstallments = useMemo(() => {
        if (!debts || debts.length === 0) return [];

        return debts.flatMap((debt) =>
            (debt.installments ?? []).map((inst) => ({
                ...inst,
                debtId: debt.id,
                debtTitle: debt.title,
                debtStatus: debt.status,
                _debt: debt,
            })),
        );
    }, [debts]);

    // Filter berdasarkan status
    const filteredInstallments = useMemo(() => {
        if (!statusFilter) return allInstallments;
        if (statusFilter === "lunas")
            return allInstallments.filter((i) => i.status === "Lunas");
        if (statusFilter === "belum_lunas")
            return allInstallments.filter((i) => i.status !== "Lunas");
        return allInstallments;
    }, [allInstallments, statusFilter]);

    // Hitung summary
    const summary = useMemo(() => {
        const total = allInstallments.length;
        const lunas = allInstallments.filter((i) => i.status === "Lunas").length;
        const belumLunas = total - lunas;
        return { total, lunas, belumLunas };
    }, [allInstallments]);

    // Reset ke halaman 1 tiap kali filter status atau perPage (breakpoint) berubah
    useEffect(() => {
        setPage(1);
    }, [statusFilter, perPage]);

    const totalPages = Math.max(1, Math.ceil(filteredInstallments.length / perPage));
    const currentPage = Math.min(page, totalPages);
    const paginatedInstallments = filteredInstallments.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage,
    );

    if (isLoading) {
        return (
            <div className="p-8 text-center text-text-400 bg-base-50/50">
                <p>Memuat riwayat kasbon pelanggan...</p>
            </div>
        );
    }

    if (!debts || debts.length === 0) {
        return (
            <div className="p-8 text-center text-text-400 bg-base-50/50">
                <p>Tidak ada riwayat kasbon aktif untuk pelanggan ini.</p>
            </div>
        );
    }

    return (
        <div className="bg-base-50 border-t border-border-100">
            {/* Header + Filter */}
            <div className="px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <h4 className="text-sm font-bold text-text-800 tracking-wide uppercase">
                        Daftar Cicilan
                    </h4>
                    <div className="flex items-center gap-1.5">
                        <div className="flex flex-col items-center justify-center min-w-13 px-2.5 py-1 rounded-lg bg-base-100">
                            <span className="text-sm font-bold text-text-800 leading-none">
                                {summary.total}
                            </span>
                            <span className="text-[9px] font-semibold text-text-500 uppercase tracking-wide mt-1">
                                Total
                            </span>
                        </div>
                        {summary.belumLunas > 0 && (
                            <div className="flex flex-col items-center justify-center min-w-13 px-2.5 py-1 rounded-lg bg-warning-50">
                                <span className="text-sm font-bold text-warning-700 leading-none">
                                    {summary.belumLunas}
                                </span>
                                <span className="text-[9px] font-semibold text-warning-600 uppercase tracking-wide mt-1">
                                    Berjalan
                                </span>
                            </div>
                        )}
                        {summary.lunas > 0 && (
                            <div className="flex flex-col items-center justify-center min-w-13 px-2.5 py-1 rounded-lg bg-success-50">
                                <span className="text-sm font-bold text-success-700 leading-none">
                                    {summary.lunas}
                                </span>
                                <span className="text-[9px] font-semibold text-success-600 uppercase tracking-wide mt-1">
                                    Lunas
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="w-full sm:w-44">
                    <Select
                        name="installment-status-filter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        options={[
                            { value: "belum_lunas", label: "Belum Lunas" },
                            { value: "lunas", label: "Lunas" },
                        ]}
                        placeholder="Semua Status"
                        placeholderDisabled={false}
                    />
                </div>
            </div>

            <div className="px-6 pb-5 flex flex-col gap-3">
                {/* Card list — mobile & tablet (< 1080px) */}
                <div className="min-[1080px]:hidden flex flex-col gap-3">
                    {filteredInstallments.length === 0 ? (
                        <div className="rounded-lg border border-border-200 bg-white p-8 text-center text-sm text-text-400">
                            {statusFilter
                                ? "Tidak ada cicilan dengan status ini."
                                : "Tidak ada data cicilan."}
                        </div>
                    ) : (
                        paginatedInstallments.map((inst, index) => {
                            const instPaid = Number(inst.paid_amount ?? 0);
                            const instRemaining = Math.max(
                                0,
                                Number(inst.total_bill ?? 0) - instPaid,
                            );
                            const globalIndex = (currentPage - 1) * perPage + index + 1;

                            return (
                                <div
                                    key={inst.id}
                                    className="rounded-lg border border-border-200 bg-white p-4 flex flex-col gap-3"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2 text-xs font-medium text-text-500">
                                            <span className="text-text-400">#{globalIndex}</span>
                                            <span className="w-1 h-1 rounded-full bg-border-300" />
                                            <CalendarDays size={14} className="text-text-400" />
                                            {formatDate(inst.due_date)}
                                        </div>
                                        <span
                                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex shrink-0 ${
                                                inst.status === "Lunas"
                                                    ? "bg-success-50 text-success-700"
                                                    : "bg-base-100 text-text-700"
                                            }`}
                                        >
                                            {inst.status}
                                        </span>
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-text-800 truncate">
                                            {inst.debtTitle}
                                        </p>
                                        <p className="text-[10px] text-text-400 mt-0.5">
                                            Cicilan ke-{inst.order}
                                        </p>
                                    </div>

                                    <div className="flex items-end justify-between gap-3">
                                        <div className="min-w-0">
                                            <p className="font-bold text-text-900">
                                                {formatCurrency(inst.total_bill)}
                                            </p>
                                            <p className="text-xs text-text-500 mt-0.5 flex items-center flex-wrap">
                                                Terbayar {formatCurrency(instPaid)}
                                                <Dot size={16} className="inline-block" />
                                                Sisa {formatCurrency(instRemaining)}
                                            </p>
                                            {inst.paid_date && (
                                                <p className="text-[11px] text-text-400 mt-1">
                                                    Dibayar {formatDate(inst.paid_date)}
                                                </p>
                                            )}
                                        </div>

                                        {inst.status === "Lunas" ? (
                                            <span className="inline-flex items-center gap-1.5 text-success-700 text-xs font-bold shrink-0">
                                                <CheckCircle size={15} />
                                                Terbayar
                                            </span>
                                        ) : (
                                            <Button
                                                size="sm"
                                                onClick={() => onPayInstallment(inst, inst._debt)}
                                                className="shrink-0"
                                                disabled={isPaying}
                                            >
                                                Bayar
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Table — desktop (>= 1080px) */}
                <div className="hidden min-[1080px]:block rounded-lg border border-border-200 overflow-hidden bg-white">
                    <Table>
                        <Table.Head>
                            <Table.Th className="w-14">No</Table.Th>
                            <Table.Th>Jatuh Tempo</Table.Th>
                            <Table.Th>Kasbon</Table.Th>
                            <Table.Th>Tagihan</Table.Th>
                            <Table.Th>Tgl Bayar</Table.Th>
                            <Table.Th className="text-center">Status</Table.Th>
                            <Table.Th className="text-right">Aksi</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {filteredInstallments.length === 0 ? (
                                <Table.Empty
                                    colSpan={7}
                                    message={
                                        statusFilter
                                            ? "Tidak ada cicilan dengan status ini."
                                            : "Tidak ada data cicilan."
                                    }
                                />
                            ) : (
                                paginatedInstallments.map((inst, index) => {
                                    const instPaid = Number(inst.paid_amount ?? 0);
                                    const instRemaining = Math.max(
                                        0,
                                        Number(inst.total_bill ?? 0) - instPaid,
                                    );
                                    const globalIndex = (currentPage - 1) * perPage + index + 1;

                                    return (
                                        <Table.Tr key={inst.id}>
                                            <Table.Td className="text-text-600 font-medium">
                                                {globalIndex}
                                            </Table.Td>

                                            <Table.Td>
                                                <div className="flex items-center gap-2 text-text-700">
                                                    <CalendarDays size={14} className="text-text-400" />
                                                    {formatDate(inst.due_date)}
                                                </div>
                                            </Table.Td>

                                            <Table.Td>
                                                <p className="text-sm font-medium text-text-700 truncate max-w-40">
                                                    {inst.debtTitle}
                                                </p>
                                                <p className="text-[10px] text-text-400 mt-0.5">
                                                    Cicilan ke-{inst.order}
                                                </p>
                                            </Table.Td>

                                            <Table.Td>
                                                <p className="font-bold text-text-900">
                                                    {formatCurrency(inst.total_bill)}
                                                </p>
                                                <p className="text-xs text-text-500 mt-0.5">
                                                    Terbayar {formatCurrency(instPaid)}
                                                    <Dot size={16} className="inline-block" />
                                                    Sisa {formatCurrency(instRemaining)}
                                                </p>
                                            </Table.Td>

                                            <Table.Td className="text-text-600 text-xs font-medium">
                                                {formatDate(inst.paid_date)}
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

                                            <Table.Td className="text-right">
                                                {inst.status === "Lunas" ? (
                                                    <span className="inline-flex items-center gap-1.5 text-success-700 text-xs font-bold">
                                                        <CheckCircle size={15} />
                                                        Terbayar
                                                    </span>
                                                ) : (
                                                    <Button
                                                        size="sm"
                                                        onClick={() => onPayInstallment(inst, inst._debt)}
                                                        className="ml-auto"
                                                        disabled={isPaying}
                                                    >
                                                        Bayar
                                                    </Button>
                                                )}
                                            </Table.Td>
                                        </Table.Tr>
                                    );
                                })
                            )}
                        </Table.Body>
                    </Table>
                </div>

                {/* Pagination — dipakai bareng card & table */}
                {filteredInstallments.length > 0 && totalPages > 1 && (
                    <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-medium text-text-500">
                            Halaman {currentPage} dari {totalPages}
                        </span>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                            >
                                <ChevronLeft size={14} /> Sebelumnya
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                            >
                                Berikutnya <ChevronRight size={14} />
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

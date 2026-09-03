import React, { useState } from "react";
import { Printer, Calendar, Receipt } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "@/Components/Elements/Buttons/Button";
import { formatCurrency, formatDateTime } from "@/Utils/formatters";
import { printThermalReceipt } from "@/Utils/printHelper";

const METHOD = {
    cash: { label: "Tunai", cls: "bg-success-50 text-success-700" },
    transfer: { label: "Transfer", cls: "bg-info-50 text-info-700" },
    kasbon: { label: "Kasbon", cls: "bg-warning-50 text-warning-700" },
};

function Row({ label, value, strong, danger }) {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-text-500">{label}</span>
            <span
                className={`tabular-nums ${
                    danger
                        ? "text-danger-700 font-bold"
                        : strong
                          ? "text-text-900 font-bold"
                          : "text-text-700 font-medium"
                }`}
            >
                {value}
            </span>
        </div>
    );
}

export default function TransactionDetailModal({
    isOpen,
    onClose,
    transaction,
}) {
    const [paperSize, setPaperSize] = useState("58mm");

    const t = transaction;
    const method = t
        ? (METHOD[t.payment_method] ?? {
              label: t.payment_method ?? "-",
              cls: "bg-base-100 text-text-600",
          })
        : null;
    const isDebt = t?.payment_method === "kasbon";
    const items = t?.items ?? [];
    const remaining = t
        ? Math.max(0, (t.total ?? 0) - (t.paid_amount ?? 0))
        : 0;

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title="Detail Transaksi"
            size="lg"
            scrollable={false}
        >
            {!t ? null : (
                <div className="flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-lg font-bold text-text-900 tabular-nums">
                                #{String(t.id).padStart(5, "0")}
                            </p>
                            <p className="text-xs text-text-500 mt-0.5 flex items-center gap-1.5">
                                <Calendar size={12} className="shrink-0" />
                                {formatDateTime(t.created_at)}
                            </p>
                        </div>
                        <span
                            className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${method.cls}`}
                        >
                            {method.label}
                        </span>
                    </div>

                    {/* Kasir + Pelanggan */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-base-50 border border-border-100 p-3">
                            <p className="text-[11px] uppercase tracking-wider font-bold text-text-400">
                                Kasir
                            </p>
                            <p className="text-sm font-medium text-text-800 mt-1 truncate">
                                {t.user?.name || "-"}
                            </p>
                        </div>
                        <div className="rounded-xl bg-base-50 border border-border-100 p-3">
                            <p className="text-[11px] uppercase tracking-wider font-bold text-text-400">
                                Pelanggan
                            </p>
                            <p className="text-sm font-medium text-text-800 mt-1 truncate">
                                {t.customer?.name || "Umum"}
                            </p>
                        </div>
                    </div>

                    {/* Rincian barang */}
                    <div className="rounded-xl border border-border-100 overflow-hidden">
                        <div className="bg-base-50 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-text-400 flex items-center gap-1.5">
                            <Receipt size={12} /> Rincian Barang
                        </div>
                        <ul className="divide-y divide-border-50 max-h-64 overflow-y-auto">
                            {items.length === 0 ? (
                                <li className="px-4 py-5 text-center text-xs text-text-400">
                                    Tidak ada rincian barang
                                </li>
                            ) : (
                                items.map((it, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start justify-between gap-3 px-4 py-2.5"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-text-800 truncate">
                                                {it.product_name}
                                            </p>
                                            <p className="text-xs text-text-400 mt-0.5 tabular-nums">
                                                {it.quantity} ×{" "}
                                                {formatCurrency(it.sell_price)}
                                            </p>
                                        </div>
                                        <span className="text-sm font-semibold text-text-800 tabular-nums shrink-0">
                                            {formatCurrency(it.subtotal)}
                                        </span>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>

                    {/* Ringkasan pembayaran */}
                    <div className="rounded-xl bg-base-50 border border-border-100 p-4 flex flex-col gap-2">
                        <Row
                            label="Total"
                            value={formatCurrency(t.total ?? 0)}
                            strong
                        />
                        <Row
                            label={`Dibayar (${method.label})`}
                            value={formatCurrency(t.paid_amount ?? 0)}
                        />
                        {!isDebt && (t.change_amount ?? 0) > 0 && (
                            <Row
                                label="Kembalian"
                                value={formatCurrency(t.change_amount)}
                            />
                        )}
                        {isDebt && (
                            <Row
                                label="Sisa Hutang"
                                value={formatCurrency(remaining)}
                                danger
                            />
                        )}
                    </div>

                    {/* Cetak struk */}
                    <div className="flex items-center gap-2 border-t border-border-100 pt-4">
                        <div className="flex gap-1 shrink-0">
                            {["58mm", "80mm"].map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => setPaperSize(size)}
                                    className={`min-h-11 px-3 py-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                                        paperSize === size
                                            ? "bg-primary-600 text-white border-primary-600"
                                            : "bg-white text-text-600 border-border-300 hover:border-primary-400"
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        <Button
                            onClick={() => printThermalReceipt(t, paperSize)}
                            className="flex-1"
                        >
                            <Printer size={15} /> Cetak Struk
                        </Button>
                    </div>
                </div>
            )}
        </ModalContainer>
    );
}

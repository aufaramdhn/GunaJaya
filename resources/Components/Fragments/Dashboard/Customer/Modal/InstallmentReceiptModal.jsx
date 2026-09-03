import { useState } from "react";
import { CheckCircle2, Printer, RefreshCw } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "@/Components/Elements/Buttons/Button";
import { formatCurrency } from "@/Utils/formatters";
import { printInstallmentReceipt } from "@/Utils/printHelper";

export default function InstallmentReceiptModal({ isOpen, onClose, receiptData }) {
    const [paperSize, setPaperSize] = useState(
        () => localStorage.getItem("pos_paper_size") || "58mm"
    );
    const [isPrinting, setIsPrinting] = useState(false);

    const handlePaperSizeChange = (size) => {
        setPaperSize(size);
        localStorage.setItem("pos_paper_size", size);
    };

    const handlePrint = () => {
        if (!receiptData) return;
        setIsPrinting(true);
        try {
            printInstallmentReceipt(receiptData, paperSize);
        } catch (e) {
            console.error("Gagal mencetak:", e);
        }
        setTimeout(() => setIsPrinting(false), 1000);
    };

    if (!receiptData) return null;

    const paymentMethodText =
        { cash: "Tunai", transfer: "Transfer" }[receiptData.paymentMethod] ||
        receiptData.paymentMethod;

    const isLunas = receiptData.debtStatus === "Lunas";

    return (
        <ModalContainer isOpen={isOpen} onClose={onClose} size="md">
            <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4 text-emerald-600 shadow-sm animate-in fade-in zoom-in-50 duration-300">
                    <CheckCircle2 size={36} />
                </div>

                <h3 className="text-slate-800 font-bold text-xl mb-1">
                    Pembayaran Berhasil
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                    Cicilan berhasil dicatat.
                </p>

                {/* Ringkasan */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6 flex flex-col gap-3 shadow-inner">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Pelanggan</span>
                        <span className="text-slate-800 font-semibold">
                            {receiptData.customerName || "-"}
                        </span>
                    </div>
                    <div className="flex justify-between items-start text-sm">
                        <span className="text-slate-500 font-medium shrink-0">Kasbon</span>
                        <span className="text-slate-800 font-semibold text-right max-w-[55%]">
                            {receiptData.debtTitle || "-"}
                        </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Cicilan ke-</span>
                        <span className="text-slate-800 font-semibold">
                            {receiptData.installmentOrder ?? "-"}
                        </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Metode</span>
                        <span className="text-slate-800 font-semibold">
                            {paymentMethodText}
                        </span>
                    </div>

                    <hr className="border-slate-200/60 my-0.5" />

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Dibayar</span>
                        <span className="text-slate-800 font-bold">
                            {formatCurrency(receiptData.amountPaid)}
                        </span>
                    </div>

                    <div
                        className={`flex justify-between items-center px-3 py-2 rounded-xl text-sm mt-1 animate-in fade-in ${
                            isLunas
                                ? "bg-emerald-50 border border-emerald-100/50"
                                : "bg-red-50 border border-red-100"
                        }`}
                    >
                        <span
                            className={`font-bold ${
                                isLunas ? "text-emerald-700" : "text-red-700"
                            }`}
                        >
                            Sisa Hutang
                        </span>
                        <span
                            className={`font-extrabold text-base ${
                                isLunas ? "text-emerald-800" : "text-red-800"
                            }`}
                        >
                            {formatCurrency(receiptData.debtRemaining)}
                        </span>
                    </div>
                </div>

                {/* Konfigurasi Printer */}
                <div className="w-full bg-white border border-slate-100 rounded-2xl p-4 mb-6 flex flex-col gap-4 text-left shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Konfigurasi Printer Thermal
                    </h4>
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm font-medium">
                            Ukuran Kertas
                        </span>
                        <div className="flex gap-1.5 bg-slate-50 p-0.5 rounded-xl border border-slate-100">
                            {["58mm", "80mm"].map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => handlePaperSizeChange(size)}
                                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                                        paperSize === size
                                            ? "bg-white text-slate-800 shadow-sm border border-slate-100"
                                            : "text-slate-400 hover:text-slate-600"
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="w-full flex gap-3">
                    <Button
                        type="button"
                        onClick={handlePrint}
                        disabled={isPrinting}
                        variant="ghost"
                        className="flex-1 py-3 text-slate-600 border border-slate-200 font-semibold hover:bg-slate-50 flex items-center justify-center gap-2"
                    >
                        {isPrinting ? (
                            <RefreshCw className="w-4 h-4 animate-spin text-slate-500" />
                        ) : (
                            <Printer className="w-4 h-4 text-slate-500" />
                        )}
                        Cetak Struk
                    </Button>
                    <Button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/10 border-none"
                    >
                        Selesai
                    </Button>
                </div>
            </div>
        </ModalContainer>
    );
}

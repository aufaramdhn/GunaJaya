import { useState } from "react";
import { CheckCircle2, Printer, RefreshCw } from "lucide-react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import Button from "@/Components/Elements/Buttons/Button";
import { formatCurrency } from "@/Utils/formatters";
import { printThermalReceipt } from "@/Utils/printHelper";

export default function TransactionSuccessModal({
    isOpen,
    onClose,
    transaction,
}) {
    // Membaca pengaturan printer dari localStorage
    const [paperSize, setPaperSize] = useState(() => {
        return localStorage.getItem("pos_paper_size") || "58mm";
    });
    const [autoPrint, setAutoPrint] = useState(() => {
        const saved = localStorage.getItem("pos_auto_print");
        return saved === null ? true : saved === "true";
    });
    const [isPrinting, setIsPrinting] = useState(false);

    // Menyimpan pengaturan printer ke localStorage saat berubah
    const handlePaperSizeChange = (size) => {
        setPaperSize(size);
        localStorage.setItem("pos_paper_size", size);
    };

    const handleAutoPrintToggle = (value) => {
        setAutoPrint(value);
        localStorage.setItem("pos_auto_print", String(value));
    };

    // Fungsi Cetak
    const handlePrint = () => {
        if (!transaction) return;
        setIsPrinting(true);
        try {
            printThermalReceipt(transaction, paperSize);
        } catch (e) {
            console.error("Gagal melakukan pencetakan:", e);
        }
        // Simulasikan feedback visual loading
        setTimeout(() => setIsPrinting(false), 1000);
    };

    if (!transaction) return null;

    const isDebt = transaction.payment_method === "kasbon";
    const paymentMethodText = {
        cash: "Tunai (Cash)",
        transfer: "Transfer",
        kasbon: "Hutang (Kasbon)",
    }[transaction.payment_method] || transaction.payment_method;

    const remainingDebt = isDebt ? (transaction.total - transaction.paid_amount) : 0;

    return (
        <ModalContainer isOpen={isOpen} onClose={onClose} size="md">
            <div className="flex flex-col items-center text-center">
                {/* Icon Success */}
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4 text-emerald-600 shadow-sm animate-in fade-in zoom-in-50 duration-300">
                    <CheckCircle2 size={36} />
                </div>

                {/* Title */}
                <h3 className="text-slate-800 font-bold text-xl mb-1">
                    Transaksi Berhasil
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                    Data transaksi telah berhasil disimpan ke database.
                </p>

                {/* Ringkasan Pembayaran */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6 flex flex-col gap-3 shadow-inner">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">No. Nota</span>
                        <span className="text-slate-800 font-bold">#{transaction.id}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Metode Pembayaran</span>
                        <span className="text-slate-800 font-semibold">{paymentMethodText}</span>
                    </div>

                    <hr className="border-slate-200/60 my-0.5" />

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Total Belanja</span>
                        <span className="text-slate-800 font-bold text-slate-900">{formatCurrency(transaction.total)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Jumlah Dibayar</span>
                        <span className="text-slate-800 font-bold text-slate-900">{formatCurrency(transaction.paid_amount)}</span>
                    </div>

                    {/* Tampilkan Kembalian jika cash */}
                    {!isDebt && (
                        <div className="flex justify-between items-center bg-emerald-50 border border-emerald-100/50 rounded-xl px-3 py-2 text-sm mt-1 animate-in fade-in">
                            <span className="text-emerald-700 font-bold">Kembalian</span>
                            <span className="text-emerald-800 font-extrabold text-base">
                                {formatCurrency(transaction.change_amount)}
                            </span>
                        </div>
                    )}

                    {/* Tampilkan Sisa Hutang jika kasbon */}
                    {isDebt && (
                        <div className="flex justify-between items-center bg-red-50 border border-red-100 rounded-xl px-3 py-2 text-sm mt-1 animate-in fade-in">
                            <span className="text-red-700 font-bold">Sisa Hutang (Hutang)</span>
                            <span className="text-red-800 font-extrabold text-base">
                                {formatCurrency(remainingDebt)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Pengaturan Printer Thermal */}
                <div className="w-full bg-white border border-slate-100 rounded-2xl p-4 mb-6 flex flex-col gap-4 text-left shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Konfigurasi Printer Thermal
                    </h4>

                    {/* Opsi Ukuran Kertas */}
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm font-medium">Ukuran Kertas</span>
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

                    {/* Opsi Cetak Otomatis */}
                    <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm font-medium">Cetak Otomatis</span>
                        <div className="flex gap-1.5 bg-slate-50 p-0.5 rounded-xl border border-slate-100">
                            {[
                                { val: true, label: "Aktif" },
                                { val: false, label: "Nonaktif" },
                            ].map((opt) => (
                                <button
                                    key={String(opt.val)}
                                    type="button"
                                    onClick={() => handleAutoPrintToggle(opt.val)}
                                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                                        autoPrint === opt.val
                                            ? "bg-white text-slate-800 shadow-sm border border-slate-100"
                                            : "text-slate-400 hover:text-slate-600"
                                    }`}
                                >
                                    {opt.label}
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
                        Cetak Nota
                    </Button>
                    <Button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/10 border-none"
                    >
                        Transaksi Baru
                    </Button>
                </div>
            </div>
        </ModalContainer>
    );
}

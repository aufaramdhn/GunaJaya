import { formatCurrency, formatDateTime } from "./formatters";

/**
 * Helper: teks rata tengah (bisa memproses teks multi-baris)
 */
const centerText = (text, width) => {
    return wrapText(text, width).map(line => {
        const pad = width - line.length;
        if (pad <= 0) return line;
        const left = Math.floor(pad / 2);
        return " ".repeat(left) + line;
    }).join("\n");
};

/**
 * Helper: dua kolom — kiri rata kiri, kanan rata kanan
 */
const leftRight = (left, right, width) => {
    const space = Math.max(1, width - left.length - right.length);
    return left + " ".repeat(space) + right;
};

/**
 * Helper: potong teks panjang berdasarkan kata agar muat di lebar kolom
 */
const wrapText = (text, width) => {
    const lines = [];
    let remaining = text;
    while (remaining.length > width) {
        let breakAt = remaining.lastIndexOf(" ", width);
        if (breakAt <= 0) breakAt = width;
        lines.push(remaining.substring(0, breakAt));
        remaining = remaining.substring(breakAt).trimStart();
    }
    if (remaining.length > 0) lines.push(remaining);
    return lines;
};

/**
 * Mencetak nota belanja menggunakan printer thermal via hidden iframe.
 * Menggunakan format PURE PLAIN TEXT dengan spasi manual untuk centering.
 * Sangat handal dan stabil meskipun ukuran kertas di browser diset ke "Letter".
 * @param {Object} transaction - Objek data transaksi lengkap dari backend
 * @param {string} paperSize - Lebar kertas printer ("58mm" atau "80mm")
 */
export const printThermalReceipt = (transaction, paperSize = "58mm") => {
    if (!transaction) return;

    const is80mm = paperSize === "80mm";
    const W = is80mm ? 42 : 30; // Jumlah karakter per baris
    const divider = "-".repeat(W);

    // Format tanggal
    const dateFormatted = formatDateTime(transaction.created_at || new Date());

    const lines = [];

    // ===== HEADER =====
    lines.push(centerText("TOKO GUNA JAYA", W));
    lines.push(centerText("Penyedia Bahan Bangunan", W));
    lines.push(centerText("& Alat Teknik", W));
    lines.push(divider);

    // ===== INFO TRANSAKSI =====
    lines.push(leftRight("No. Nota:", `#${transaction.id}`, W));
    lines.push(leftRight("Tanggal:", dateFormatted, W));
    lines.push(leftRight("Kasir:", transaction.user?.name || "-", W));
    if (transaction.customer) {
        lines.push(leftRight("Pelanggan:", transaction.customer.name, W));
    }
    lines.push(divider);

    // ===== DAFTAR BARANG =====
    (transaction.items || []).forEach((item) => {
        const name = item.product_name || "Barang Tanpa Nama";
        const qtyPrice = `${item.quantity} x ${formatCurrency(item.sell_price)}`;
        const subtotal = formatCurrency(item.subtotal);

        // Wrap nama barang jika panjang
        wrapText(name, W).forEach((l) => lines.push(l));
        lines.push(leftRight("  " + qtyPrice, subtotal, W));
    });
    lines.push(divider);

    // ===== TOTAL & PEMBAYARAN =====
    const paymentMethodText =
        {
            cash: "Tunai",
            transfer: "Transfer",
            kasbon: "Hutang",
        }[transaction.payment_method] || transaction.payment_method;

    const isDebt = transaction.payment_method === "kasbon";

    lines.push(leftRight("Pembayaran:", paymentMethodText, W));
    lines.push(leftRight("Total:", formatCurrency(transaction.total), W));
    lines.push(
        leftRight(
            `Bayar (${paymentMethodText}):`,
            formatCurrency(transaction.paid_amount),
            W
        )
    );

    if (!isDebt && transaction.change_amount > 0) {
        lines.push(
            leftRight("Kembalian:", formatCurrency(transaction.change_amount), W)
        );
    }
    if (isDebt) {
        const remainingDebt = transaction.total - transaction.paid_amount;
        lines.push(
            leftRight("Sisa Hutang:", formatCurrency(remainingDebt), W)
        );
    }
    lines.push(divider);

    // ===== STATUS =====
    const statusText = isDebt ? "STATUS: HUTANG" : "STATUS: LUNAS";
    lines.push(centerText(statusText, W));
    lines.push(divider);

    // ===== FOOTER =====
    // Urutan dibalik: "Terima Kasih" sengaja diletakkan paling akhir supaya
    // baris yang carry-over ke nota berikutnya (efek mekanis tear-bar printer)
    // adalah frasa lengkap yang netral, bukan potongan kalimat "dapat ditukar".
    lines.push(centerText("Barang yang sudah dibeli tidak", W));
    lines.push(centerText("dapat ditukar/dikembalikan", W));
    lines.push(centerText("Terima Kasih", W));

    const plainTextReceipt = lines.join("\n");

    // ========== BANGUN HTML DENGAN LEBAR TERKUNCI ==========
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title></title>
            <style>
                * {
                    box-sizing: border-box;
                }
                @page {
                    margin: 0;
                    size: ${is80mm ? "80mm" : "58mm"} auto;
                }
                @media print {
                    html, body {
                        margin: 0 !important;
                        padding: 0 !important;
                        width: ${is80mm ? "80mm" : "58mm"} !important;
                    }
                }
                html, body {
                    margin: 0;
                    padding: 0;
                    width: ${is80mm ? "80mm" : "58mm"};
                    background: #fff;
                }
                pre {
                    margin: 0;
                    padding: 2mm 1mm;
                    font-family: 'Courier New', Courier, monospace;
                    font-size: ${is80mm ? "11px" : "10px"};
                    line-height: 1.35;
                    color: #000;
                    white-space: pre;
                }
            </style>
        </head>
        <body>
            <pre>${plainTextReceipt}</pre>
        </body>
        </html>
    `;

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(htmlContent);
    doc.close();

    // Beri sedikit waktu untuk render sebelum cetak
    setTimeout(() => {
        try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        } catch (e) {
            console.error("Gagal mencetak:", e);
        }
        setTimeout(() => {
            iframe.remove();
        }, 1000);
    }, 150);
};

/**
 * Mencetak struk pembayaran cicilan via printer thermal.
 * @param {Object} data - Data pembayaran cicilan
 * @param {string} paperSize - "58mm" atau "80mm"
 */
export const printInstallmentReceipt = (data, paperSize = "58mm") => {
    if (!data) return;

    const is80mm = paperSize === "80mm";
    const W = is80mm ? 42 : 30;
    const divider = "-".repeat(W);

    const dateFormatted = formatDateTime(data.paidAt || new Date());
    const paymentMethodText =
        { cash: "Tunai", transfer: "Transfer" }[data.paymentMethod] ||
        data.paymentMethod;

    const lines = [];

    // ===== HEADER =====
    lines.push(centerText("TOKO GUNA JAYA", W));
    lines.push(centerText("Penyedia Bahan Bangunan", W));
    lines.push(centerText("& Alat Teknik", W));
    lines.push(divider);

    // ===== INFO =====
    lines.push(leftRight("Tanggal:", dateFormatted, W));
    lines.push(leftRight("Pelanggan:", data.customerName || "-", W));
    const titleLines = wrapText(data.debtTitle || "-", W - 10);
    titleLines.forEach((l, i) => {
        lines.push(i === 0 ? leftRight("Kasbon:", l, W) : " ".repeat(10) + l);
    });
    lines.push(leftRight("Cicilan ke-:", String(data.installmentOrder), W));
    lines.push(leftRight("Metode:", paymentMethodText, W));
    lines.push(divider);

    // ===== PEMBAYARAN =====
    lines.push(leftRight("Dibayar:", formatCurrency(data.amountPaid), W));
    lines.push(leftRight("Sisa Hutang:", formatCurrency(data.debtRemaining), W));
    lines.push(divider);

    // ===== STATUS =====
    const statusText =
        data.debtStatus === "Lunas" ? "STATUS: LUNAS" : "STATUS: BERJALAN";
    lines.push(centerText(statusText, W));
    lines.push(divider);

    // ===== FOOTER =====
    lines.push(centerText("Terima Kasih", W));

    const plainTextReceipt = lines.join("\n");

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title></title>
            <style>
                * {
                    box-sizing: border-box;
                }
                @page {
                    margin: 0;
                    size: ${is80mm ? "80mm" : "58mm"} auto;
                }
                @media print {
                    html, body {
                        margin: 0 !important;
                        padding: 0 !important;
                        width: ${is80mm ? "80mm" : "58mm"} !important;
                    }
                }
                html, body {
                    margin: 0;
                    padding: 0;
                    width: ${is80mm ? "80mm" : "58mm"};
                    background: #fff;
                }
                pre {
                    margin: 0;
                    padding: 2mm 1mm;
                    font-family: 'Courier New', Courier, monospace;
                    font-size: ${is80mm ? "11px" : "10px"};
                    line-height: 1.35;
                    color: #000;
                    white-space: pre;
                }
            </style>
        </head>
        <body>
            <pre>${plainTextReceipt}</pre>
        </body>
        </html>
    `;

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(htmlContent);
    doc.close();

    setTimeout(() => {
        try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        } catch (e) {
            console.error("Gagal mencetak:", e);
        }
        setTimeout(() => iframe.remove(), 1000);
    }, 150);
};

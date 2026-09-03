import BrandLogo from "@/Components/Elements/Common/BrandLogo";
import { ShieldCheck, TrendingUp, Package, Copyright } from "lucide-react";

const features = [
    { icon: Package, text: "Kelola stok barang bangunan real-time" },
    { icon: TrendingUp, text: "Laporan penjualan & keuntungan harian" },
    { icon: ShieldCheck, text: "Multi-peran: Admin & Staf kasir" },
];

export default function AuthLeftPanel() {
    return (
        <div className="hidden lg:flex w-[55%] relative overflow-hidden flex-col">
            {/* Gambar latar */}
            <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
                alt="Toko Bangunan"
                className="absolute inset-0 w-full h-full object-cover scale-105"
            />
            {/* Overlay berlapis untuk kedalaman visual */}
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/75 to-black/40" />
            <div className="absolute inset-0 bg-linear-to-r from-black/30 to-transparent" />

            {/* Konten */}
            <div className="relative z-10 flex flex-col justify-between h-full p-14">
                <BrandLogo variant="light" />

                <div className="flex flex-col gap-8">
                    {/* Judul utama */}
                    <div>
                        <h1 className="text-4xl font-extrabold text-white leading-tight mb-4 tracking-tight">
                            Kelola toko bangunan
                            <br />
                            <span className="text-info-500">
                                lebih mudah
                            </span>{" "}
                            &amp; efisien.
                        </h1>
                        <p className="text-white/55 text-sm leading-relaxed max-w-xs">
                            Satu platform terintegrasi untuk stok, kasir,
                            pelanggan, dan laporan bisnis.
                        </p>
                    </div>

                    {/* Daftar fitur */}
                    <ul className="flex flex-col gap-3">
                        {features.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center shrink-0">
                                    <Icon size={15} className="text-info-500" />
                                </div>
                                <span className="text-white/70 text-sm">
                                    {text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Footer kecil */}
                <p className="text-white/30 text-xs">
                    <Copyright size={12} className="inline-block mr-1 mb-0.5" />
                    {new Date().getFullYear()} GunaJaya. Hak cipta dilindungi.
                </p>
            </div>
        </div>
    );
}

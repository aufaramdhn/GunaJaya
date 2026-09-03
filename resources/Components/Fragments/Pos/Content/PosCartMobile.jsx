import { useRef, useState } from "react";
import { ShoppingCart, ChevronUp, Trash2, Plus, Minus, X } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";

const CLOSE_THRESHOLD = 80;

export default function PosCartMobile({ cart, total, onUpdateQty, onRemove, onClearCart, onCheckout }) {
    const [open, setOpen] = useState(false);
    const [dragY, setDragY] = useState(0);
    const [dragging, setDragging] = useState(false);
    const startYRef = useRef(0);

    const handleCheckout = () => {
        setOpen(false);
        onCheckout();
    };

    const handleDragStart = (e) => {
        startYRef.current = e.touches[0].clientY;
        setDragging(true);
    };

    const handleDragMove = (e) => {
        if (!dragging) return;
        const delta = e.touches[0].clientY - startYRef.current;
        if (delta > 0) setDragY(delta);
    };

    const handleDragEnd = () => {
        setDragging(false);
        if (dragY > CLOSE_THRESHOLD) setOpen(false);
        setDragY(0);
    };

    return (
        <div className="lg:hidden">
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={() => setOpen(false)}
            />

            {/* Bottom Sheet */}
            <div
                className={`fixed inset-x-0 bottom-0 z-50 flex flex-col bg-base-0 rounded-t-2xl shadow-2xl ${dragging ? "" : "transition-transform duration-300 ease-out"}`}
                style={{
                    maxHeight: "75dvh",
                    transform: open ? `translateY(${dragY}px)` : "translateY(100%)",
                }}
            >
                {/* Drag handle */}
                <div
                    className="flex justify-center pt-3 pb-2 shrink-0 touch-none cursor-grab active:cursor-grabbing"
                    onTouchStart={handleDragStart}
                    onTouchMove={handleDragMove}
                    onTouchEnd={handleDragEnd}
                >
                    <div className="w-10 h-1 rounded-full bg-border-300" />
                </div>

                {/* Sheet header */}
                <div
                    className="flex items-center gap-2 px-4 py-2.5 border-b border-border-200 shrink-0"
                    onTouchStart={handleDragStart}
                    onTouchMove={handleDragMove}
                    onTouchEnd={handleDragEnd}
                >
                    <ShoppingCart size={15} className="text-text-600" />
                    <h2 className="text-sm font-bold text-text-800">Keranjang</h2>
                    <span className="text-xs text-text-500 font-medium">{cart.length} item</span>
                    {cart.length > 0 && (
                        <button
                            onClick={onClearCart}
                            className="ml-auto text-danger-600 hover:text-danger-700 hover:bg-danger-50 p-1.5 rounded-lg transition-colors"
                            title="Kosongkan keranjang"
                        >
                            <Trash2 size={14} />
                        </button>
                    )}
                    <button
                        onClick={() => setOpen(false)}
                        className={`p-1.5 rounded-lg hover:bg-base-100 transition-colors text-text-400 ${cart.length > 0 ? "" : "ml-auto"}`}
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto min-h-0">
                    {!cart.length ? (
                        <div className="flex flex-col items-center justify-center py-12 text-text-400">
                            <ShoppingCart size={36} className="mb-2.5 opacity-40" />
                            <p className="text-sm">Keranjang kosong</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-border-100">
                            {cart.map((item) => (
                                <div key={item.id} className="px-4 py-3">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="text-text-800 font-medium text-sm flex-1 pr-2 leading-snug">{item.name}</p>
                                        <button onClick={() => onRemove(item.id)} className="text-text-400 hover:text-danger-700 transition-colors shrink-0">
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-text-500 text-xs">{formatCurrency(item.sell_price)}</p>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => onUpdateQty(item.id, item.qty - 1)}
                                                className="w-7 h-7 rounded-lg bg-base-100 hover:bg-base-200 flex items-center justify-center transition-colors"
                                            >
                                                <Minus size={11} />
                                            </button>
                                            <span className="text-text-800 font-semibold text-sm w-6 text-center tabular-nums">{item.qty}</span>
                                            <button
                                                onClick={() => onUpdateQty(item.id, item.qty + 1)}
                                                className="w-7 h-7 rounded-lg bg-base-100 hover:bg-base-200 flex items-center justify-center transition-colors"
                                            >
                                                <Plus size={11} />
                                            </button>
                                        </div>
                                        <p className="text-text-900 font-semibold text-sm tabular-nums">{formatCurrency(item.subtotal)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="border-t border-border-200 px-4 pt-3 pb-8 shrink-0">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-text-600 text-sm">Total</span>
                        <span className="text-text-900 font-bold text-xl tabular-nums">{formatCurrency(total)}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={!cart.length}
                        className="w-full py-3 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Proses Pembayaran
                    </button>
                </div>
            </div>

            {/* Bottom Bar — always visible, hidden when sheet open (sheet covers it) */}
            <div className="fixed bottom-0 inset-x-0 z-30 bg-base-0 border-t border-border-200 p-3">
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="w-full flex items-center gap-3 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 transition-colors text-white px-4 py-3 rounded-xl"
                >
                    <div className="relative">
                        <ShoppingCart size={18} />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-white text-primary-700 text-[10px] font-bold flex items-center justify-center leading-none">
                                {cart.length > 9 ? "9+" : cart.length}
                            </span>
                        )}
                    </div>
                    <span className="text-sm font-medium">
                        {cart.length === 0 ? "Keranjang kosong" : `${cart.length} item`}
                    </span>
                    <span className="flex-1 text-right font-bold tabular-nums">{formatCurrency(total)}</span>
                    <ChevronUp size={16} className="shrink-0 opacity-70" />
                </button>
            </div>
        </div>
    );
}

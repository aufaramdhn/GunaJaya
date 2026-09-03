import React from "react";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { formatCurrency } from "@/Utils/formatters";

export default function PosCart({
    cart,
    total,
    onUpdateQty,
    onRemove,
    onClearCart,
    onCheckout,
}) {
    return (
        <div className="hidden lg:flex flex-col flex-1 min-h-0 bg-base-0 border border-border-200 rounded-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border-200">
                <ShoppingCart size={16} className="text-text-600" />
                <h2 className="text-sm font-bold text-text-800">Keranjang</h2>
                <span className="ml-auto text-xs text-text-500 font-medium">
                    {cart.length} item
                </span>
                {cart.length > 0 && (
                    <button
                        onClick={onClearCart}
                        className="ml-2 text-danger-600 hover:text-danger-700 hover:bg-danger-50 p-1.5 rounded-lg transition-colors flex items-center justify-center"
                        title="Kosongkan Keranjang"
                    >
                        <Trash2 size={14} />
                    </button>
                )}
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
                {!cart.length ? (
                    <div className="flex flex-col items-center justify-center h-full text-text-400 py-10">
                        <ShoppingCart size={32} className="mb-2" />
                        <p className="text-sm">Keranjang kosong</p>
                    </div>
                ) : (
                    <div className="divide-y divide-border-100">
                        {cart.map((item) => (
                            <div key={item.id} className="px-4 py-3">
                                <div className="flex justify-between items-start mb-2">
                                    <p className="text-text-800 font-medium text-sm flex-1 pr-2">
                                        {item.name}
                                    </p>
                                    <button
                                        onClick={() => onRemove(item.id)}
                                        className="text-text-400 hover:text-danger-700 transition-colors"
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-text-600 text-xs">
                                        {formatCurrency(item.sell_price)}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() =>
                                                onUpdateQty(
                                                    item.id,
                                                    item.qty - 1,
                                                )
                                            }
                                            className="w-6 h-6 rounded-lg bg-base-100 hover:bg-base-200 flex items-center justify-center transition-colors"
                                        >
                                            <Minus size={11} />
                                        </button>
                                        <span className="text-text-800 font-semibold text-sm w-6 text-center">
                                            {item.qty}
                                        </span>
                                        <button
                                            onClick={() =>
                                                onUpdateQty(
                                                    item.id,
                                                    item.qty + 1,
                                                )
                                            }
                                            className="w-6 h-6 rounded-lg bg-base-100 hover:bg-base-200 flex items-center justify-center transition-colors"
                                        >
                                            <Plus size={11} />
                                        </button>
                                    </div>
                                    <p className="text-text-900 font-semibold text-sm">
                                        {formatCurrency(item.subtotal)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer total + checkout */}
            <div className="border-t border-border-200 px-4 py-4">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-text-600 text-sm">Total</span>
                    <span className="text-text-900 font-bold text-lg">
                        {formatCurrency(total)}
                    </span>
                </div>
                <button
                    onClick={onCheckout}
                    disabled={!cart.length}
                    className="w-full py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Proses Pembayaran
                </button>
            </div>
        </div>
    );
}

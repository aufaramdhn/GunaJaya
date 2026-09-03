import { useState } from "react";
import { Head } from "@inertiajs/react";
import PosLayout from "@/Components/Layouts/PosLayout";
import PosLeftPanel from "@/Components/Fragments/Pos/Content/PosLeftPanel";
import PosCart from "@/Components/Fragments/Pos/Content/PosCart";
import PosCartMobile from "@/Components/Fragments/Pos/Content/PosCartMobile";
import CheckoutModal from "@/Components/Fragments/Pos/Modal/PosCheckoutModal";
import PosQuickAddProductModal from "@/Components/Fragments/Pos/Modal/PosQuickAddProductModal";
import TransactionSuccessModal from "@/Components/Fragments/Pos/Modal/TransactionSuccessModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import { useCart } from "@/Hooks/Pos/useCart";
import { useCheckout } from "@/Hooks/Pos/useCheckout";
import { useSearchItem } from "@/Hooks/Pos/useSearchItem";

export default function Home() {
    const { items, search, handleSearch, clearSearch, isLoading } = useSearchItem();
    const [showQuickAdd, setShowQuickAdd] = useState(false);
    const { cart, addToCart, updateQty, removeFromCart, clearCart, total } =
        useCart();
    const checkout = useCheckout(cart, total, clearCart);

    const handleItemAdded = (item) => {
        if (item) addToCart(item);
    };

    return (
        <>
            <Head title="Kasir" />
            <PosLayout>
                <div className="flex-1 w-full flex flex-col lg:flex-row gap-4 min-h-0 py-2 md:py-4">
                    <div className="flex-1 flex flex-col min-h-0">
                        <PosLeftPanel
                            items={items}
                            cart={cart}
                            search={search}
                            onSearch={handleSearch}
                            onClear={clearSearch}
                            onAddToCart={addToCart}
                            onQuickAdd={() => setShowQuickAdd(true)}
                            isLoading={isLoading}
                        />
                    </div>
                    <div className="hidden lg:flex lg:w-80 flex-col lg:flex-none min-h-0 lg:mt-0">
                        <PosCart
                            cart={cart}
                            total={total}
                            onUpdateQty={updateQty}
                            onRemove={removeFromCart}
                            onClearCart={clearCart}
                            onCheckout={checkout.openCheckout}
                        />
                    </div>
                </div>

                <PosCartMobile
                    cart={cart}
                    total={total}
                    onUpdateQty={updateQty}
                    onRemove={removeFromCart}
                    onClearCart={clearCart}
                    onCheckout={checkout.openCheckout}
                />

                <PosQuickAddProductModal
                    isOpen={showQuickAdd}
                    onClose={() => setShowQuickAdd(false)}
                    onItemAdded={handleItemAdded}
                />
                <CheckoutModal
                    isOpen={checkout.showModal}
                    onClose={() => checkout.setShowModal(false)}
                    data={checkout.data}
                    handleChange={checkout.handleChange}
                    handleSubmit={checkout.handleSubmit}
                    processing={checkout.processing}
                    errors={checkout.errors}
                    total={total}
                />

                <AlertModal
                    isOpen={checkout.showAmountAlertModal}
                    onClose={checkout.closeAmountAlertModal}
                    type="warning"
                    title="Nominal Belum Valid"
                    message="Nominal pembayaran belum diisi. Masukkan jumlah bayar lebih dari 0 untuk melanjutkan transaksi."
                />

                <TransactionSuccessModal
                    isOpen={checkout.showSuccessModal}
                    onClose={() => {
                        checkout.setShowSuccessModal(false);
                        checkout.setLastTransaction(null);
                    }}
                    transaction={checkout.lastTransaction}
                />
            </PosLayout>
        </>
    );
}

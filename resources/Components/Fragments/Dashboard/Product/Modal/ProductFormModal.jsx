import React, { useState } from "react";
import { usePage } from "@inertiajs/react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import ProductForm from "@/Components/Fragments/Dashboard/Product/Form/ProductForm";
import { useCreateProduct } from "@/Hooks/Dashboard/Product/useCreateProduct";
import { useEditProduct } from "@/Hooks/Dashboard/Product/useEditProduct";
import CategoryFormModal from "@/Components/Fragments/Dashboard/Category/Modal/CategoryFormModal";

export default function ProductFormModal({ isOpen, onClose, product = null }) {
    if (!isOpen) return null;

    const { auth, categories } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";
    const isEdit = !!product;

    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

    return (
        <>
            <ModalContainer
                isOpen={isOpen}
                onClose={onClose}
                title={isEdit ? "Edit Barang" : "Tambah Barang"}
            >
                {isEdit ? (
                    <EditForm
                        product={product}
                        isAdmin={isAdmin}
                        categories={categories ?? []}
                        onClose={onClose}
                        onSuccess={onClose}
                        onAddCategory={() => setIsCategoryModalOpen(true)}
                    />
                ) : (
                    <CreateForm
                        isAdmin={isAdmin}
                        categories={categories ?? []}
                        onClose={onClose}
                        onSuccess={onClose}
                        onAddCategory={() => setIsCategoryModalOpen(true)}
                    />
                )}
            </ModalContainer>

            {/* Modal Tambah Kategori Cepat */}
            <CategoryFormModal
                isOpen={isCategoryModalOpen}
                onClose={() => setIsCategoryModalOpen(false)}
            />
        </>
    );
}

function CreateForm({
    isAdmin,
    categories,
    onClose,
    onSuccess,
    onAddCategory,
}) {
    const { data, handleChange, handleSubmit, processing, errors } =
        useCreateProduct(onSuccess, isAdmin);

    return (
        <ProductForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            isAdmin={isAdmin}
            categories={categories}
            onClose={onClose}
            onAddCategory={onAddCategory}
        />
    );
}

function EditForm({
    product,
    isAdmin,
    categories,
    onClose,
    onSuccess,
    onAddCategory,
}) {
    const { data, handleChange, handleSubmit, processing, errors } =
        useEditProduct(product, onSuccess, isAdmin);

    return (
        <ProductForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            isAdmin={isAdmin}
            categories={categories}
            onClose={onClose}
            onAddCategory={onAddCategory}
        />
    );
}

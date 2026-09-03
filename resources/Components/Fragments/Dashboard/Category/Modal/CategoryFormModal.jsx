import React from "react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import CategoryForm from "../Form/CategoryForm";
import { useCreateCategory } from "@/Hooks/Dashboard/Category/useCreateCategory";
import { useEditCategory } from "@/Hooks/Dashboard/Category/useEditCategory";

export default function CategoryFormModal({ isOpen, onClose, category = null }) {
    if (!isOpen) return null;

    const isEdit = !!category;

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? "Edit Kategori" : "Tambah Kategori"}
        >
            {isEdit ? (
                <EditForm
                    category={category}
                    onClose={onClose}
                    onSuccess={onClose}
                />
            ) : (
                <CreateForm
                    onClose={onClose}
                    onSuccess={onClose}
                />
            )}
        </ModalContainer>
    );
}

function CreateForm({ onClose, onSuccess }) {
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
    } = useCreateCategory(onSuccess);

    return (
        <CategoryForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            onClose={onClose}
        />
    );
}

function EditForm({ category, onClose, onSuccess }) {
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
    } = useEditCategory(category, onSuccess);

    return (
        <CategoryForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            onClose={onClose}
        />
    );
}

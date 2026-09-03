import React, { useState } from "react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import CustomerForm from "@/Components/Fragments/Dashboard/Customer/Form/CustomerForm";
import { useCreateCustomer } from "@/Hooks/Dashboard/Customer/useCreateCustomer";
import { useEditCustomer } from "@/Hooks/Dashboard/Customer/useEditCustomer";

export default function CustomerFormModal({
    isOpen,
    onClose,
    customer = null,
}) {
    if (!isOpen) return null;

    const isEdit = !!customer;

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? "Edit Pelanggan" : "Tambah Pelanggan"}
        >
            {isEdit ? (
                <EditForm
                    customer={customer}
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
    } = useCreateCustomer(onSuccess);

    return (
        <CustomerForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            onClose={onClose}
        />
    );
}

function EditForm({ customer, onClose, onSuccess }) {
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
    } = useEditCustomer(customer, onSuccess);

    return (
        <CustomerForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            onClose={onClose}
        />
    );
}

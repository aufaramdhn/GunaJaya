import { useState } from "react";
import ModalContainer from "@/Components/Elements/Common/ModalContainer";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import UserForm from "@/Components/Fragments/Dashboard/User/Form/UserForm";
import { useCreateUser } from "@/Hooks/Dashboard/User/useCreateUser";
import { useEditUser } from "@/Hooks/Dashboard/User/useEditUser";

export default function UserFormModal({ isOpen, onClose, user = null }) {
    if (!isOpen) return null;

    const isEdit = !!user;

    return (
        <ModalContainer
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? "Edit Pengguna" : "Tambah Pengguna"}
        >
            {isEdit ? (
                <EditForm
                    user={user}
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
    } = useCreateUser(onSuccess);

    return (
        <UserForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            showPassword
            onClose={onClose}
        />
    );
}

function EditForm({ user, onClose, onSuccess }) {
    const {
        data,
        handleChange,
        handleSubmit,
        processing,
        errors,
    } = useEditUser(user, onSuccess);

    return (
        <UserForm
            data={data}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            processing={processing}
            errors={errors}
            showPassword={false}
            onClose={onClose}
        />
    );
}

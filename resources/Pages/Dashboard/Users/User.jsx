import { useState } from "react";
import { Head, usePage } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import UserHeader from "@/Components/Fragments/Dashboard/User/Content/UserHeader";
import UserFilter from "@/Components/Fragments/Dashboard/User/Content/UserFilter";
import UserTable from "@/Components/Fragments/Dashboard/User/Content/UserTable";
import UserFormModal from "@/Components/Fragments/Dashboard/User/Modal/UserFormModal";

function Index() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const handleTambah = () => {
        setSelectedUser(null);
        setModalOpen(true);
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setModalOpen(true);
    };

    const handleClose = () => {
        setModalOpen(false);
        setSelectedUser(null);
    };

    return (
        <>
            <Head title="Manajemen Pengguna" />
            <div className="flex flex-col gap-4">
                <UserHeader onTambah={handleTambah} />
                <UserFilter />
                <UserTable onEdit={handleEdit} />
            </div>
            <UserFormModal
                isOpen={modalOpen}
                onClose={handleClose}
                user={selectedUser}
            />
        </>
    );
}

Index.layout = [DashLayout];

export default Index;

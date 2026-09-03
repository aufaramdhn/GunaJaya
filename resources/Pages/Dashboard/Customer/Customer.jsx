import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import CustomerHeader from "@/Components/Fragments/Dashboard/Customer/Content/CustomerHeader";
import CustomerStats from "@/Components/Fragments/Dashboard/Customer/Content/CustomerStats";
import CustomerFilter from "@/Components/Fragments/Dashboard/Customer/Content/CustomerFilter";
import CustomerTable from "@/Components/Fragments/Dashboard/Customer/Content/CustomerTable";
import CustomerFormModal from "@/Components/Fragments/Dashboard/Customer/Modal/CustomerFormModal";
import { useCustomerDebt } from "@/Hooks/Dashboard/Customer/useCustomerDebt";
import { useCustomerTransactions } from "@/Hooks/Dashboard/Customer/useCustomerTransactions";

export default function Index() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const debtState = useCustomerDebt();
    const transactionState = useCustomerTransactions();

    const handleTambah = () => {
        setSelectedCustomer(null);
        setModalOpen(true);
    };

    const handleEdit = (customer) => {
        setSelectedCustomer(customer);
        setModalOpen(true);
    };

    const handleClose = () => {
        setModalOpen(false);
        setSelectedCustomer(null);
    };

    return (
        <>
            <Head title="Manajemen Pelanggan" />
            <DashLayout>
                <div className="flex flex-col gap-4">
                    <CustomerHeader onTambah={handleTambah} />
                    <CustomerStats />
                    <CustomerFilter />
                    <CustomerTable
                        debtState={debtState}
                        transactionState={transactionState}
                        onEdit={handleEdit}
                    />
                </div>
                <CustomerFormModal
                    isOpen={modalOpen}
                    onClose={handleClose}
                    customer={selectedCustomer}
                />
            </DashLayout>
        </>
    );
}

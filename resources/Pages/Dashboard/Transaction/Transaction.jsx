import React from "react";
import { Head } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import TransactionHeader from "@/Components/Fragments/Dashboard/Transaction/Content/TransactionHeader";
import TransactionStats from "@/Components/Fragments/Dashboard/Transaction/Content/TransactionStats";
import TransactionFilter from "@/Components/Fragments/Dashboard/Transaction/Content/TransactionFilter";
import TransactionTable from "@/Components/Fragments/Dashboard/Transaction/Content/TransactionTable";

export default function Index() {
    return (
        <>
            <Head title="Transaksi" />
            <DashLayout>
                <div className="flex flex-col gap-4">
                    <TransactionHeader />
                    <TransactionStats />
                    <TransactionFilter />
                    <TransactionTable />
                </div>
            </DashLayout>
        </>
    );
}

import React, { useState } from "react";
import { Head, usePage } from "@inertiajs/react";
import DashLayout from "@/Components/Layouts/DashLayout";
import ProductHeader from "@/Components/Fragments/Dashboard/Product/Content/ProductHeader";
import ProductFilter from "@/Components/Fragments/Dashboard/Product/Content/ProductFilter";
import ProductTable from "@/Components/Fragments/Dashboard/Product/Content/ProductTable";
import ProductFormModal from "@/Components/Fragments/Dashboard/Product/Modal/ProductFormModal";
import CategoryOverviewCard from "@/Components/Fragments/Dashboard/Category/Content/CategoryOverviewCard";
import ProductStats from "@/Components/Fragments/Dashboard/Product/Content/ProductStats";
import CategoryTable from "@/Components/Fragments/Dashboard/Category/Content/CategoryTable";

import CategoryFormModal from "@/Components/Fragments/Dashboard/Category/Modal/CategoryFormModal";

export default function Index({ items, categories, canManage }) {
    const { auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    const [viewMode, setViewMode] = useState("product"); // "product" | "category"

    // Product Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Category Modal State
    const [categoryModalOpen, setCategoryModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const handleTambah = () => {
        setSelectedProduct(null);
        setModalOpen(true);
    };

    const handleEdit = (product) => {
        setSelectedProduct(product);
        setModalOpen(true);
    };

    const handleClose = () => {
        setModalOpen(false);
        setSelectedProduct(null);
    };

    // Category Handlers
    const handleTambahCategory = () => {
        setSelectedCategory(null);
        setCategoryModalOpen(true);
    };

    const handleEditCategory = (category) => {
        setSelectedCategory(category);
        setCategoryModalOpen(true);
    };

    const handleCloseCategory = () => {
        setCategoryModalOpen(false);
        setSelectedCategory(null);
    };

    return (
        <>
            <Head
                title={
                    viewMode === "product"
                        ? "Manajemen Barang"
                        : "Manajemen Kategori"
                }
            />
            <DashLayout
                breadcrumbItems={
                    viewMode === "category"
                        ? [
                            { href: "/dashboard", label: "Dasbor" },
                            {
                                href: "/dashboard/products",
                                label: "Manajemen Barang",
                            },
                            { label: "Manajemen Kategori" },
                        ]
                        : null
                }
            >
                {viewMode === "product" ? (
                    <div className="flex flex-col gap-4 animate-in fade-in duration-300">
                        <ProductHeader onTambah={handleTambah} />
                        <ProductStats />
                        {isAdmin && (
                            <CategoryOverviewCard
                                categories={categories}
                                onManageClick={() => setViewMode("category")}
                            />
                        )}
                        <ProductFilter />
                        <ProductTable onEdit={handleEdit} />
                        <ProductFormModal
                            isOpen={modalOpen}
                            onClose={handleClose}
                            product={selectedProduct}
                        />
                    </div>
                ) : (
                    <div className="animate-in fade-in duration-300">
                        <CategoryTable
                            isAdmin={isAdmin}
                            onBack={() => setViewMode("product")}
                            onEdit={handleEditCategory}
                            onTambah={handleTambahCategory}
                        />
                        <CategoryFormModal
                            isOpen={categoryModalOpen}
                            onClose={handleCloseCategory}
                            category={selectedCategory}
                        />
                    </div>
                )}
            </DashLayout>
        </>
    );
}

import React, { useEffect, useState } from "react";
import {
    ChevronLeft,
    Pencil,
    Trash2,
    Plus,
    RotateCcw,
    CalendarDays,
} from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import TableCheckbox from "@/Components/Elements/Inputs/TableCheckbox";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";
import { useDeleteCategory } from "@/Hooks/Dashboard/Category/useDeleteCategory";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";
import { useCategoryFilterState } from "@/Hooks/Dashboard/Category/useCategoryFilterState";

const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

function formatDate(dateStr) {
    if (!dateStr || isNaN(new Date(dateStr).getTime())) return "-";
    return DATE_FORMATTER.format(new Date(dateStr));
}

function CategoryCardSkeleton() {
    return (
        <div className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                <Skeleton className="w-9 h-9 rounded-full shrink-0" />
                <Skeleton className="h-3.5 flex-1" />
            </div>
            <div className="px-4 py-3">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-10" />
                    <Skeleton className="h-3 w-24" />
                </div>
            </div>
            <div className="flex gap-1.5 px-4 pb-3 pt-2 border-t border-border-100">
                <Skeleton className="w-8 h-8 rounded-lg" />
                <Skeleton className="w-8 h-8 rounded-lg" />
            </div>
        </div>
    );
}

export default function CategoryTable({ isAdmin, onBack, onEdit, onTambah }) {
    useSearchShortcut("category-search-input");

    const { deleteCategory, bulkDeleteCategories, isDeleting } = useDeleteCategory();
    const [selectedRows, setSelectedRows] = useState([]);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [bulkDeleteModal, setBulkDeleteModal] = useState(false);
    const {
        search, setSearch, sort, setSort,
        visibleCategories, isLoading, resetFilterState,
    } = useCategoryFilterState();

    useEffect(() => {
        const visibleIds = new Set(visibleCategories.map((category) => category.id));
        setSelectedRows((prev) => prev.filter((id) => visibleIds.has(id)));
    }, [visibleCategories]);

    const handleSelectAll = (e) => {
        if (e.target.checked) setSelectedRows(visibleCategories.map((i) => i.id));
        else setSelectedRows([]);
    };

    const handleSelectRow = (id) => {
        setSelectedRows((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
    };

    const handleDelete = () => {
        if (deleteModal.item) {
            deleteCategory(deleteModal.item.id, () => {
                setSelectedRows((prev) => prev.filter((id) => id !== deleteModal.item.id));
                setDeleteModal({ show: false, item: null });
            });
        }
    };

    const handleBulkDelete = () => {
        if (selectedRows.length > 0) {
            bulkDeleteCategories(selectedRows, () => {
                setSelectedRows([]);
                setBulkDeleteModal(false);
            });
        }
    };

    return (
        <div className="flex flex-col gap-4 animate-in slide-in-from-right-4 duration-300">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3 sm:items-center sm:gap-4 min-w-0">
                    <Button variant="ghost" size="icon" onClick={onBack}>
                        <ChevronLeft size={20} />
                    </Button>
                    <div className="min-w-0">
                        <h1 className="text-2xl font-bold text-text-900 leading-tight">Manajemen Kategori</h1>
                        <p className="text-sm text-text-600 leading-relaxed">Pusat kontrol daftar klasifikasi produk Anda.</p>
                    </div>
                </div>
                <Button onClick={onTambah} className="w-full sm:w-auto">
                    <Plus size={18} /> Tambah Kategori
                </Button>
            </div>

            <ConfirmModal
                isOpen={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={handleDelete}
                title="Hapus Kategori"
                message={deleteModal.item ? `Apakah Anda yakin ingin menghapus permanen kategori "${deleteModal.item.name}"?` : ""}
                confirmText="Ya, Hapus"
                loading={isDeleting}
                variant="danger"
            />
            <ConfirmModal
                isOpen={bulkDeleteModal}
                onClose={() => setBulkDeleteModal(false)}
                onConfirm={handleBulkDelete}
                title="Hapus Kategori Terpilih"
                message={`Hapus permanen ${selectedRows.length} kategori yang dipilih? Tindakan ini tidak dapat dibatalkan.`}
                confirmText={`Ya, Hapus ${selectedRows.length} Kategori`}
                loading={isDeleting}
                variant="danger"
            />

            <div className="flex flex-col lg:flex-row gap-4">
                {/* Filter sidebar */}
                <div className="lg:w-72 shrink-0">
                    <Card className="border-border-200 lg:sticky lg:top-24">
                        <Card.Body className="px-4 py-4 flex flex-col gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">Pencarian Kategori</p>
                                <Input
                                    name="category-search-input"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari nama kategori..."
                                    className="pr-28"
                                    suffix={<SearchShortcutBadge />}
                                />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">Urutkan</p>
                                <Select
                                    name="sort"
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    options={[
                                        { value: "newest",    label: "Terbaru" },
                                        { value: "oldest",    label: "Terlama" },
                                        { value: "name_asc",  label: "Nama A-Z" },
                                        { value: "name_desc", label: "Nama Z-A" },
                                    ]}
                                    placeholderDisabled={false}
                                />
                            </div>
                            {(search || sort !== "newest") && (
                                <Button type="button" variant="ghost" size="sm" onClick={() => resetFilterState()} className="w-full">
                                    <RotateCcw size={14} /> Atur Ulang
                                </Button>
                            )}
                        </Card.Body>
                    </Card>
                </div>

                {/* Table / Cards */}
                <div className="flex-1 min-w-0">
                    <Card className="overflow-hidden">
                        {/* Bulk action */}
                        {isAdmin && selectedRows.length > 0 && (
                            <div className="bg-info-50 border-b border-info-500/20 px-4 sm:px-5 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <span className="text-info-700 text-sm font-semibold leading-relaxed">{selectedRows.length} kategori dipilih</span>
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <Button type="button" variant="ghost" size="sm" onClick={() => setSelectedRows([])} className="w-full sm:w-auto">
                                        Batal
                                    </Button>
                                    <Button variant="danger-ghost" size="sm" onClick={() => setBulkDeleteModal(true)} disabled={isDeleting} className="w-full sm:w-auto">
                                        <Trash2 size={14} /> Hapus Terpilih
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* ── Mobile cards (< sm) ── */}
                        <div className="min-[1080px]:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => <CategoryCardSkeleton key={i} />)
                            ) : !visibleCategories.length ? (
                                <p className="px-5 py-10 text-center text-sm text-text-400">Tidak ada data kategori</p>
                            ) : (
                                visibleCategories.map((cat) => (
                                    <div key={cat.id} className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
                                        <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                                            <div className="w-9 h-9 rounded-full bg-primary-600/10 flex items-center justify-center shrink-0">
                                                <span className="text-primary-700 font-bold text-sm">{cat.name?.charAt(0).toUpperCase()}</span>
                                            </div>
                                            <p className="font-bold text-text-900 text-sm leading-snug flex-1 min-w-0">{cat.name}</p>
                                        </div>
                                        <div className="px-4 py-3">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-text-400">Dibuat</span>
                                                <div className="flex items-center gap-1 text-text-700 font-medium">
                                                    <CalendarDays size={11} className="text-text-400" />
                                                    <span>{formatDate(cat.created_at)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-1.5 px-4 pb-3 pt-2 border-t border-border-100">
                                            <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(cat)}>
                                                <Pencil size={14} />
                                            </Button>
                                            {isAdmin && (
                                                <Button size="icon" variant="icon-danger" title="Hapus" onClick={() => setDeleteModal({ show: true, item: cat })}>
                                                    <Trash2 size={14} />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* ── Desktop table (≥ sm) ── */}
                        <div className="hidden min-[1080px]:block">
                            <Table>
                                <Table.Head>
                                    <Table.Th className="w-10 px-4">
                                        <TableCheckbox
                                            checked={visibleCategories.length > 0 && visibleCategories.every((cat) => selectedRows.includes(cat.id))}
                                            indeterminate={selectedRows.length > 0 && !visibleCategories.every((cat) => selectedRows.includes(cat.id))}
                                            onChange={handleSelectAll}
                                        />
                                    </Table.Th>
                                    <Table.Th className="w-12 text-center">No</Table.Th>
                                    <Table.Th>Nama Kategori</Table.Th>
                                    <Table.Th>Dibuat</Table.Th>
                                    <Table.Th className="text-center">Aksi</Table.Th>
                                </Table.Head>
                                <Table.Body>
                                    {isLoading ? (
                                        Array.from({ length: 5 }).map((_, i) => (
                                            <Table.Tr key={i}>
                                                <Table.Td className="px-4"><Skeleton className="w-4 h-4 rounded" /></Table.Td>
                                                <Table.Td className="text-center"><Skeleton className="h-4 w-5 mx-auto" /></Table.Td>
                                                <Table.Td><Skeleton className="h-4 w-40" /></Table.Td>
                                                <Table.Td><Skeleton className="h-4 w-28" /></Table.Td>
                                                <Table.Td>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <Skeleton className="w-8 h-8 rounded-lg" />
                                                        <Skeleton className="w-8 h-8 rounded-lg" />
                                                    </div>
                                                </Table.Td>
                                            </Table.Tr>
                                        ))
                                    ) : !visibleCategories.length ? (
                                        <Table.Empty colSpan={5} message="Tidak ada data kategori" />
                                    ) : (
                                        visibleCategories.map((cat, index) => (
                                            <Table.Tr key={cat.id} className={selectedRows.includes(cat.id) ? "bg-base-50" : ""}>
                                                <Table.Td className="px-4">
                                                    <TableCheckbox
                                                        checked={selectedRows.includes(cat.id)}
                                                        onChange={() => handleSelectRow(cat.id)}
                                                    />
                                                </Table.Td>
                                                <Table.Td className="text-center font-medium text-text-600">{index + 1}</Table.Td>
                                                <Table.Td>
                                                    <span className="font-bold text-text-800">{cat.name}</span>
                                                </Table.Td>
                                                <Table.Td>
                                                    <div className="flex items-center gap-2 text-text-500 text-xs">
                                                        <CalendarDays size={13} className="text-text-400" />
                                                        {formatDate(cat.created_at)}
                                                    </div>
                                                </Table.Td>
                                                <Table.Td className="text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(cat)}>
                                                            <Pencil size={15} />
                                                        </Button>
                                                        {isAdmin && (
                                                            <Button size="icon" variant="icon-danger" title="Hapus" onClick={() => setDeleteModal({ show: true, item: cat })}>
                                                                <Trash2 size={15} />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </Table.Td>
                                            </Table.Tr>
                                        ))
                                    )}
                                </Table.Body>
                            </Table>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

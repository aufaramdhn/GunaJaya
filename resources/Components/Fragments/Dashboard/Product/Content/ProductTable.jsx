import React, { useEffect, useState } from "react";
import { Pencil, Power, Trash2, Check, X } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import Pagination from "@/Components/Elements/Common/Pagination";
import ImagePreviewModal from "@/Components/Elements/Common/ImagePreviewModal";
import CategoryIcon from "@/Components/Elements/Common/CategoryIcon";
import TableCheckbox from "@/Components/Elements/Inputs/TableCheckbox";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import { useProduct } from "@/Hooks/Dashboard/Product/useProduct";
import { useToggleProduct } from "@/Hooks/Dashboard/Product/useToggleProduct";
import { useDeleteProduct } from "@/Hooks/Dashboard/Product/useDeleteProduct";
import { formatCurrency } from "@/Utils/formatters";

const STATUS_STYLE = {
    true: "bg-success-50 text-success-700 border border-success-500/25",
    false: "bg-danger-50 text-danger-700 border border-danger-500/25",
};

const resolveImageUrl = (url) => {
    if (!url) return null;
    if (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("blob:") ||
        url.startsWith("data:")
    ) return url;
    const path = window.location.pathname;
    const markers = ["/dashboard", "/pos", "/login"];
    const marker = markers.find((m) => path.includes(m));
    const basePath = marker ? path.split(marker)[0] : "";
    return `${basePath}${url}`;
};

function ProductCardSkeleton() {
    return (
        <div className="rounded-xl border border-border-200 shadow-sm overflow-hidden bg-base-0">
            <Skeleton className="w-full h-40 rounded-none" />
            <div className="px-4 py-3">
                <Skeleton className="h-4 w-3/4 mb-2.5" />
                <div className="flex flex-col gap-1.5 mt-2">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex items-center justify-between">
                            <Skeleton className="h-3 w-16" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border-100">
                    <Skeleton className="flex-1 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                </div>
            </div>
        </div>
    );
}

export default function ProductTable({ onEdit }) {
    const { items, links, currentPage, perPage, handlePerPageChange, isAdmin, isLoading } = useProduct();
    const toggleProduct = useToggleProduct();
    const { deleteProduct, bulkDeleteProducts, isDeleting } = useDeleteProduct();

    const [selectedRows, setSelectedRows] = useState([]);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [bulkDeleteModal, setBulkDeleteModal] = useState(false);
    const [previewImage, setPreviewImage] = useState({ open: false, src: "", alt: "" });

    useEffect(() => {
        const itemIds = new Set((items || []).map((item) => item.id));
        setSelectedRows((prev) => prev.filter((id) => itemIds.has(id)));
    }, [items]);

    const handleSelectAll = (e) => {
        if (e.target.checked) setSelectedRows(items?.map((i) => i.id) || []);
        else setSelectedRows([]);
    };

    const handleSelectRow = (id) => {
        setSelectedRows((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
        );
    };

    const handleBulkDelete = () => {
        if (selectedRows.length > 0) {
            bulkDeleteProducts(selectedRows, () => {
                setBulkDeleteModal(false);
                setSelectedRows([]);
            });
        }
    };

    return (
        <>
            <ImagePreviewModal
                isOpen={previewImage.open}
                onClose={() => setPreviewImage({ open: false, src: "", alt: "" })}
                src={previewImage.src}
                alt={previewImage.alt}
            />
            <ConfirmModal
                isOpen={toggleProduct.showConfirm}
                onClose={() => toggleProduct.setShowConfirm(false)}
                onConfirm={toggleProduct.handleToggle}
                title={toggleProduct.selectedProduct?.is_available ? "Tandai Tidak Tersedia" : "Tandai Tersedia"}
                message={`Ubah status "${toggleProduct.selectedProduct?.name}"?`}
                confirmText="Ya, Ubah"
                loading={toggleProduct.isToggling}
                variant="warning"
            />
            <ConfirmModal
                isOpen={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={() => {
                    if (deleteModal.item) {
                        deleteProduct(deleteModal.item.id, () => {
                            setSelectedRows((prev) => prev.filter((id) => id !== deleteModal.item.id));
                            setDeleteModal({ show: false, item: null });
                        });
                    }
                }}
                title="Hapus Barang"
                message={deleteModal.item ? `Apakah Anda yakin ingin menghapus permanen "${deleteModal.item.name}"?` : ""}
                confirmText="Ya, Hapus"
                loading={isDeleting}
                variant="danger"
            />
            <ConfirmModal
                isOpen={bulkDeleteModal}
                onClose={() => setBulkDeleteModal(false)}
                onConfirm={handleBulkDelete}
                title="Hapus Terpilih"
                message={`Berhati-hatilah, Anda akan menghapus permanen ${selectedRows.length} barang yang terpilih sekaligus.`}
                confirmText={`Ya, Hapus ${selectedRows.length} Item`}
                loading={isDeleting}
                variant="danger"
            />

            <Card className="overflow-hidden">
                {isAdmin && selectedRows.length > 0 && (
                    <div className="bg-info-50 border-b border-info-500/20 px-5 py-3 flex items-center justify-between">
                        <span className="text-info-700 text-sm font-semibold">{selectedRows.length} item dipilih</span>
                        <div className="flex items-center gap-2">
                            <Button type="button" variant="ghost" size="sm" onClick={() => setSelectedRows([])}>
                                Batal
                            </Button>
                            <Button variant="danger-ghost" size="sm" onClick={() => setBulkDeleteModal(true)}>
                                <Trash2 size={14} /> Hapus Terpilih
                            </Button>
                        </div>
                    </div>
                )}

                {/* ── Mobile cards (< sm) ── */}
                <div className="min-[1080px]:hidden">
                    {isAdmin && !isLoading && !!items?.length && (
                        <div className="flex items-center gap-3 px-4 pt-3 pb-2 border-b border-border-100">
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                                <TableCheckbox
                                    checked={items?.length > 0 && selectedRows.length === items.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < (items?.length ?? 0)}
                                    onChange={handleSelectAll}
                                />
                                <span className="text-sm font-medium text-text-700">Pilih Semua</span>
                            </label>
                        </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                    {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => <ProductCardSkeleton key={i} />)
                    ) : !items?.length ? (
                        <p className="px-5 py-10 text-center text-sm text-text-400">Tidak ada data barang</p>
                    ) : (
                        items.map((item) => {
                            const imageSrc = resolveImageUrl(item.image_url);
                            const catName = typeof item.category === "object" ? item.category?.name : (item.category ?? null);
                            return (
                                <div key={item.id} className="rounded-xl border border-border-200 shadow-sm overflow-hidden bg-base-0">
                                    <div className="relative">
                                        <button
                                            type="button"
                                            className="block w-full h-40 bg-base-50 overflow-hidden cursor-zoom-in"
                                            onClick={() => imageSrc && setPreviewImage({ open: true, src: imageSrc, alt: item.name })}
                                        >
                                            {imageSrc
                                                ? <img src={imageSrc} alt={item.name} className="w-full h-full object-cover" />
                                                : <div className="w-full h-full flex items-center justify-center"><CategoryIcon category={item.category} size={40} /></div>
                                            }
                                        </button>
                                        {isAdmin && (
                                            <div className="absolute top-2.5 left-2.5 z-10">
                                                <TableCheckbox
                                                    checked={selectedRows.includes(item.id)}
                                                    onChange={() => handleSelectRow(item.id)}
                                                />
                                            </div>
                                        )}
                                        <span className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 shadow-sm ${STATUS_STYLE[String(item.is_available)]}`}>
                                            {item.is_available
                                                ? <><Check size={9} strokeWidth={3} /> Tersedia</>
                                                : <><X size={9} strokeWidth={3} /> Habis</>
                                            }
                                        </span>
                                    </div>

                                    <div className="px-4 py-3">
                                        <p className="font-bold text-text-900 text-sm leading-snug">{item.name}</p>
                                        <div className="mt-2 flex flex-col gap-1.5">
                                            {catName && (
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-text-400">Kategori</span>
                                                    <span className="font-medium text-text-700">{catName}</span>
                                                </div>
                                            )}
                                            {isAdmin && (
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-text-400">Harga Beli</span>
                                                    <span className="font-semibold text-text-800">{formatCurrency(item.buy_price)}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="text-text-400">Harga Jual</span>
                                                <span className="font-semibold text-primary-700">{formatCurrency(item.sell_price)}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border-100">
                                            {isAdmin && (
                                                <Button size="sm" variant={item.is_available ? "icon-warning" : "icon-success"} title={item.is_available ? "Tandai Tidak Tersedia" : "Tandai Tersedia"} onClick={() => toggleProduct.confirmToggle(item)} className="flex-1 text-xs gap-1.5">
                                                    <Power size={13} /> {item.is_available ? "Nonaktifkan" : "Aktifkan"}
                                                </Button>
                                            )}
                                            <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(item)}>
                                                <Pencil size={14} />
                                            </Button>
                                            {isAdmin && (
                                                <Button size="icon" variant="icon-danger" title="Hapus" onClick={() => setDeleteModal({ show: true, item })}>
                                                    <Trash2 size={14} />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    </div>
                </div>

                {/* ── Desktop table (≥ sm) ── */}
                <div className="hidden min-[1080px]:block">
                    <Table>
                        <Table.Head>
                            <Table.Th className="w-10 px-4">
                                <TableCheckbox
                                    checked={items?.length > 0 && selectedRows.length === items.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < (items?.length ?? 0)}
                                    onChange={handleSelectAll}
                                />
                            </Table.Th>
                            <Table.Th className="w-12 text-center">No</Table.Th>
                            <Table.Th>Gambar</Table.Th>
                            <Table.Th>Nama Barang</Table.Th>
                            <Table.Th>Kategori</Table.Th>
                            {isAdmin && <Table.Th>Harga Beli</Table.Th>}
                            <Table.Th>Harga Jual</Table.Th>
                            <Table.Th className="text-center">Status</Table.Th>
                            <Table.Th className="text-center">Aksi</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <Table.Tr key={i}>
                                        <Table.Td className="px-4"><Skeleton className="w-4 h-4 rounded" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-4 w-5 mx-auto" /></Table.Td>
                                        <Table.Td><Skeleton className="w-20 h-20 rounded-md" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-32" /></Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-20" /></Table.Td>
                                        {isAdmin && <Table.Td><Skeleton className="h-4 w-20" /></Table.Td>}
                                        <Table.Td><Skeleton className="h-4 w-20" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-5 w-20 rounded-full mx-auto" /></Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center justify-center gap-2">
                                                {isAdmin && <Skeleton className="w-8 h-8 rounded-lg" />}
                                                <Skeleton className="w-8 h-8 rounded-lg" />
                                                {isAdmin && <Skeleton className="w-8 h-8 rounded-lg" />}
                                            </div>
                                        </Table.Td>
                                    </Table.Tr>
                                ))
                            ) : !items?.length ? (
                                <Table.Empty colSpan={9} message="Tidak ada data barang" />
                            ) : (
                                items?.map((item, index) =>
                                    (() => {
                                        const imageSrc = resolveImageUrl(item.image_url);
                                        return (
                                            <Table.Tr key={item.id} className={selectedRows.includes(item.id) ? "bg-base-50" : ""}>
                                                <Table.Td className="px-4">
                                                    <TableCheckbox checked={selectedRows.includes(item.id)} onChange={() => handleSelectRow(item.id)} />
                                                </Table.Td>
                                                <Table.Td className="text-center font-medium text-text-600">
                                                    {(currentPage - 1) * perPage + index + 1}
                                                </Table.Td>
                                                <Table.Td>
                                                    {imageSrc ? (
                                                        <button type="button" title="Klik untuk preview gambar" onClick={() => setPreviewImage({ open: true, src: imageSrc, alt: item.name })} className="block w-20 h-20 rounded-md overflow-hidden cursor-zoom-in border border-border-100 bg-base-50">
                                                            <img src={imageSrc} alt={item.name} className="w-full h-full object-cover" />
                                                        </button>
                                                    ) : (
                                                        <div className="w-20 h-20 rounded-md border border-border-100 bg-base-50 flex items-center justify-center">
                                                            <CategoryIcon category={item.category} size={32} />
                                                        </div>
                                                    )}
                                                </Table.Td>
                                                <Table.Td className="font-medium">{item.name}</Table.Td>
                                                <Table.Td className="text-text-600">
                                                    {typeof item.category === "object" ? item.category?.name : (item.category ?? "-")}
                                                </Table.Td>
                                                {isAdmin && <Table.Td className="text-text-800">{formatCurrency(item.buy_price)}</Table.Td>}
                                                <Table.Td className="text-text-800">{formatCurrency(item.sell_price)}</Table.Td>
                                                <Table.Td className="text-center">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 ${STATUS_STYLE[String(item.is_available)]}`}>
                                                        {item.is_available
                                                            ? <><Check size={10} strokeWidth={2.5} /> Tersedia</>
                                                            : <><X size={10} strokeWidth={2.5} /> Tidak Tersedia</>
                                                        }
                                                    </span>
                                                </Table.Td>
                                                <Table.Td className="text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {isAdmin && (
                                                            <Button size="icon" variant={item.is_available ? "icon-warning" : "icon-success"} title={item.is_available ? "Tandai Tidak Tersedia" : "Tandai Tersedia"} onClick={() => toggleProduct.confirmToggle(item)}>
                                                                <Power size={15} />
                                                            </Button>
                                                        )}
                                                        <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(item)}>
                                                            <Pencil size={15} />
                                                        </Button>
                                                        {isAdmin && (
                                                            <Button size="icon" variant="icon-danger" title="Hapus" onClick={() => setDeleteModal({ show: true, item })}>
                                                                <Trash2 size={15} />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </Table.Td>
                                            </Table.Tr>
                                        );
                                    })(),
                                )
                            )}
                        </Table.Body>
                    </Table>
                </div>

                <Pagination links={links} perPage={perPage} onPerPageChange={handlePerPageChange} />
            </Card>
        </>
    );
}

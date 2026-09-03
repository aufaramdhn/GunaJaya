import React, { useState } from "react";
import { Key, Pencil, PowerOff, Trash2 } from "lucide-react";
import Card from "@/Components/Elements/Common/Card";
import Table from "@/Components/Elements/Common/Table";
import Button from "@/Components/Elements/Buttons/Button";
import ConfirmModal from "@/Components/Elements/Common/ConfirmModal";
import AlertModal from "@/Components/Elements/Common/AlertModal";
import Pagination from "@/Components/Elements/Common/Pagination";
import Skeleton from "@/Components/Elements/Common/Skeleton";
import { useUser } from "@/Hooks/Dashboard/User/useUser";
import { useResetPassword } from "@/Hooks/Dashboard/User/useResetPassword";
import { useToggleActive } from "@/Hooks/Dashboard/User/useToggleActive";
import { useDeleteUser } from "@/Hooks/Dashboard/User/useDeleteUser";
import { useBulkDeleteUser } from "@/Hooks/Dashboard/User/useBulkDeleteUser";
import TableCheckbox from "@/Components/Elements/Inputs/TableCheckbox";

const ROLE_STYLE = {
    admin: "bg-info-50 text-info-700 border border-border-100",
    staff: "bg-base-100 text-text-600 border border-border-100",
};

function UserCardSkeleton() {
    return (
        <div className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                <div className="flex-1 min-w-0">
                    <Skeleton className="h-3.5 w-32 mb-1.5" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </div>
            <div className="px-4 py-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-10" />
                    <Skeleton className="h-5 w-14 rounded-full" />
                </div>
                <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-5 w-14 rounded-full" />
                </div>
            </div>
            <div className="flex gap-1.5 px-4 pb-3 pt-2 border-t border-border-100">
                {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="w-8 h-8 rounded-lg" />
                ))}
            </div>
        </div>
    );
}

export default function UserTable({ onEdit }) {
    const { users, links, currentPage, perPage, handlePerPageChange, isAdmin, isLoading, currentUserId } = useUser();
    const resetPassword = useResetPassword();
    const toggleActive = useToggleActive();
    const { deleteUser, isDeleting } = useDeleteUser();
    const { bulkDelete, isDeleting: isBulkDeleting } = useBulkDeleteUser();

    const [selectedRows, setSelectedRows] = useState([]);
    const [deleteModal, setDeleteModal] = useState({ show: false, item: null });
    const [bulkDeleteModal, setBulkDeleteModal] = useState(false);

    const selectableUsers = (users || []).filter((u) => u.id !== currentUserId);

    const handleSelectAll = (e) => {
        if (e.target.checked) setSelectedRows(selectableUsers.map(i => i.id));
        else setSelectedRows([]);
    };

    const handleSelectRow = (id) => {
        if (id === currentUserId) return;
        setSelectedRows(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const handleBulkDelete = () => {
        bulkDelete(selectedRows, () => {
            setSelectedRows([]);
            setBulkDeleteModal(false);
        });
    };

    return (
        <>
            <ConfirmModal
                isOpen={resetPassword.showConfirm}
                onClose={() => resetPassword.setShowConfirm(false)}
                onConfirm={resetPassword.handleReset}
                title="Reset Kata Sandi"
                message={`Kata sandi ${resetPassword.selectedUser?.name} akan direset. Lanjutkan?`}
                confirmText="Ya, Reset"
                variant="warning"
            />
            <ConfirmModal
                isOpen={toggleActive.showConfirm}
                onClose={() => toggleActive.setShowConfirm(false)}
                onConfirm={toggleActive.handleToggle}
                title={toggleActive.selectedUser?.is_active ? "Nonaktifkan Pengguna" : "Aktifkan Pengguna"}
                message={`Yakin ingin ${toggleActive.selectedUser?.is_active ? "menonaktifkan" : "mengaktifkan"} ${toggleActive.selectedUser?.name}?`}
                confirmText="Ya, Lanjutkan"
                loading={toggleActive.isToggling}
                variant="warning"
            />
            <ConfirmModal
                isOpen={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, item: null })}
                onConfirm={() => {
                    if (deleteModal.item) {
                        deleteUser(deleteModal.item.id, () => setDeleteModal({ show: false, item: null }));
                    }
                }}
                title="Hapus Pengguna"
                message={deleteModal.item ? `Apakah Anda yakin ingin menghapus permanen pengguna "${deleteModal.item.name}"?` : ""}
                confirmText="Ya, Hapus"
                loading={isDeleting}
                variant="danger"
            />
            <ConfirmModal
                isOpen={bulkDeleteModal}
                onClose={() => setBulkDeleteModal(false)}
                onConfirm={handleBulkDelete}
                title="Hapus Pengguna Terpilih"
                message={`Hapus permanen ${selectedRows.length} pengguna yang dipilih? Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Ya, Hapus Semua"
                loading={isBulkDeleting}
                variant="danger"
            />

            <Card className="overflow-hidden">
                {isAdmin && selectedRows.length > 0 && (
                    <div className="bg-info-50 border-b border-border-100 px-5 py-3 flex items-center justify-between">
                        <span className="text-info-700 text-sm font-semibold">{selectedRows.length} pengguna dipilih</span>
                        <Button variant="danger-ghost" size="sm" onClick={() => setBulkDeleteModal(true)}>
                            <Trash2 size={14} /> Hapus Terpilih
                        </Button>
                    </div>
                )}

                {/* ── Mobile cards (< sm) ── */}
                <div className="min-[1080px]:hidden">
                    {isAdmin && !isLoading && !!users?.length && (
                        <div className="flex items-center gap-3 px-4 pt-3 pb-2 border-b border-border-100">
                            <label className="flex items-center gap-2 cursor-pointer select-none">
                                <TableCheckbox
                                    checked={selectableUsers.length > 0 && selectedRows.length === selectableUsers.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < selectableUsers.length}
                                    onChange={handleSelectAll}
                                />
                                <span className="text-sm font-medium text-text-700">Pilih Semua</span>
                            </label>
                        </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                    {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => <UserCardSkeleton key={i} />)
                    ) : !users?.length ? (
                        <p className="col-span-2 px-5 py-10 text-center text-sm text-text-400">Tidak ada data pengguna</p>
                    ) : (
                        users.map((user) => (
                            <div key={user.id} className="rounded-xl border border-border-200 shadow-sm bg-base-0 overflow-hidden">
                                <div className="flex items-center gap-3 px-4 py-3 bg-base-50 border-b border-border-100">
                                    {isAdmin && (
                                        <TableCheckbox
                                            checked={selectedRows.includes(user.id)}
                                            onChange={() => handleSelectRow(user.id)}
                                            disabled={user.id === currentUserId}
                                            title={user.id === currentUserId ? "Tidak bisa memilih akun sendiri" : undefined}
                                        />
                                    )}
                                    <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shrink-0">
                                        <span className="text-white font-bold text-base">{user.name?.charAt(0).toUpperCase()}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-text-900 text-sm leading-tight">{user.name}</p>
                                        <p className="text-xs text-text-500 mt-0.5">@{user.username}</p>
                                    </div>
                                </div>

                                <div className="px-4 py-3 flex flex-col gap-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-text-400">Peran</span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${ROLE_STYLE[user.role] ?? ROLE_STYLE.staff}`}>
                                            {user.role === "admin" ? "Admin" : "Staf"}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-text-400">Status</span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${user.is_active ? "bg-success-50 text-success-700" : "bg-danger-50 text-danger-700"}`}>
                                            {user.is_active ? "Aktif" : "Nonaktif"}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex gap-1.5 justify-end px-4 pb-3 pt-2 border-t border-border-100">
                                    <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(user)}><Pencil size={14} /></Button>
                                    <Button size="icon" variant="icon" title="Reset Kata Sandi" onClick={() => resetPassword.confirmReset(user)}><Key size={14} /></Button>
                                    <Button
                                        size="icon"
                                        variant={user.is_active ? "icon-warning" : "icon-success"}
                                        title={user.id === currentUserId ? "Tidak bisa menonaktifkan akun sendiri" : (user.is_active ? "Nonaktifkan" : "Aktifkan")}
                                        disabled={user.id === currentUserId}
                                        onClick={() => toggleActive.confirmToggle(user)}
                                    ><PowerOff size={14} /></Button>
                                    {isAdmin && (
                                        <Button
                                            size="icon"
                                            variant="icon-danger"
                                            title={user.id === currentUserId ? "Tidak bisa menghapus akun sendiri" : "Hapus"}
                                            disabled={user.id === currentUserId}
                                            onClick={() => setDeleteModal({ show: true, item: user })}
                                        ><Trash2 size={14} /></Button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                    </div>
                </div>

                {/* ── Desktop table (≥ sm) ── */}
                <div className="hidden min-[1080px]:block">
                    <Table>
                        <Table.Head>
                            <Table.Th className="w-10 px-4">
                                <TableCheckbox
                                    checked={selectableUsers.length > 0 && selectedRows.length === selectableUsers.length}
                                    indeterminate={selectedRows.length > 0 && selectedRows.length < selectableUsers.length}
                                    onChange={handleSelectAll}
                                />
                            </Table.Th>
                            <Table.Th className="w-12 text-center">No</Table.Th>
                            <Table.Th>Nama</Table.Th>
                            <Table.Th>Username</Table.Th>
                            <Table.Th className="text-center">Peran</Table.Th>
                            <Table.Th className="text-center">Status</Table.Th>
                            <Table.Th className="text-center">Aksi</Table.Th>
                        </Table.Head>
                        <Table.Body>
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <Table.Tr key={i}>
                                        <Table.Td className="px-4"><Skeleton className="w-4 h-4 rounded" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-4 w-5 mx-auto" /></Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                                                <Skeleton className="h-4 w-32" />
                                            </div>
                                        </Table.Td>
                                        <Table.Td><Skeleton className="h-4 w-24" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-5 w-14 rounded-full mx-auto" /></Table.Td>
                                        <Table.Td className="text-center"><Skeleton className="h-5 w-16 rounded-full mx-auto" /></Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center justify-center gap-2">
                                                {[0, 1, 2, 3].map((j) => <Skeleton key={j} className="w-8 h-8 rounded-lg" />)}
                                            </div>
                                        </Table.Td>
                                    </Table.Tr>
                                ))
                            ) : !users?.length ? (
                                <Table.Empty colSpan={7} message="Tidak ada data pengguna" />
                            ) : (
                                users?.map((user, index) => (
                                    <Table.Tr key={user.id} className={selectedRows.includes(user.id) ? "bg-base-50/70" : ""}>
                                        <Table.Td className="px-4">
                                            <TableCheckbox
                                                checked={selectedRows.includes(user.id)}
                                                onChange={() => handleSelectRow(user.id)}
                                                onClick={(e) => e.stopPropagation()}
                                                disabled={user.id === currentUserId}
                                                title={user.id === currentUserId ? "Tidak bisa memilih akun sendiri" : undefined}
                                            />
                                        </Table.Td>
                                        <Table.Td className="text-center font-medium text-text-500">
                                            {(currentPage - 1) * perPage + index + 1}
                                        </Table.Td>
                                        <Table.Td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary-600/10 flex items-center justify-center shrink-0">
                                                    <span className="text-primary-600 font-bold text-xs">{user.name?.charAt(0).toUpperCase()}</span>
                                                </div>
                                                <span className="font-medium">{user.name}</span>
                                            </div>
                                        </Table.Td>
                                        <Table.Td className="text-text-500">{user.username}</Table.Td>
                                        <Table.Td className="text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${ROLE_STYLE[user.role] ?? ROLE_STYLE.staff}`}>
                                                {user.role === "admin" ? "Admin" : "Staf"}
                                            </span>
                                        </Table.Td>
                                        <Table.Td className="text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${user.is_active ? "bg-success-50 text-success-700" : "bg-danger-50 text-danger-700"}`}>
                                                {user.is_active ? "Aktif" : "Nonaktif"}
                                            </span>
                                        </Table.Td>
                                        <Table.Td className="text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <Button size="icon" variant="icon-primary" title="Edit" onClick={() => onEdit(user)}><Pencil size={15} /></Button>
                                                <Button size="icon" variant="icon" title="Reset Kata Sandi" onClick={() => resetPassword.confirmReset(user)}><Key size={15} /></Button>
                                                <Button
                                                    size="icon"
                                                    variant={user.is_active ? "icon-warning" : "icon-success"}
                                                    title={user.id === currentUserId ? "Tidak bisa menonaktifkan akun sendiri" : (user.is_active ? "Nonaktifkan" : "Aktifkan")}
                                                    disabled={user.id === currentUserId}
                                                    onClick={() => toggleActive.confirmToggle(user)}
                                                ><PowerOff size={15} /></Button>
                                                {isAdmin && (
                                                    <Button
                                                        size="icon"
                                                        variant="icon-danger"
                                                        title={user.id === currentUserId ? "Tidak bisa menghapus akun sendiri" : "Hapus"}
                                                        disabled={user.id === currentUserId}
                                                        onClick={() => setDeleteModal({ show: true, item: user })}
                                                    ><Trash2 size={15} /></Button>
                                                )}
                                            </div>
                                        </Table.Td>
                                    </Table.Tr>
                                ))
                            )}
                        </Table.Body>
                    </Table>
                </div>

                <Pagination links={links} perPage={perPage} onPerPageChange={handlePerPageChange} />
            </Card>
        </>
    );
}

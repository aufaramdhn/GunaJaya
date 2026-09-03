import { RotateCcw, Search } from "lucide-react";
import { useUser } from "@/Hooks/Dashboard/User/useUser";
import Button from "@/Components/Elements/Buttons/Button";
import Card from "@/Components/Elements/Common/Card";
import Input from "@/Components/Elements/Inputs/Input";
import Select from "@/Components/Elements/Inputs/Select";
import SearchShortcutBadge from "@/Components/Elements/Common/SearchShortcutBadge";
import { useSearchShortcut } from "@/Hooks/Common/useSearchShortcut";

export default function UserFilter() {
    useSearchShortcut("user-search-input");

    const { search, handleSearch, role, handleFilterRole, resetFilters, sort, handleSort } = useUser();

    return (
        <Card className="border-border-200">
            <Card.Body className="px-4 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
                    <div className="w-full sm:w-72">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Pencarian Pengguna
                        </p>
                        <Input
                            name="user-search-input"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Cari nama atau username..."
                            className="pr-28"
                            suffix={<SearchShortcutBadge />}
                        />
                    </div>

                    <div className="w-full sm:w-48">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Peran
                        </p>
                        <Select
                            name="role"
                            value={role}
                            onChange={(e) => handleFilterRole(e.target.value)}
                            options={[
                                { value: "admin", label: "Admin" },
                                { value: "staff", label: "Staf" },
                            ]}
                            placeholder="Semua Peran"
                            placeholderDisabled={false}
                        />
                    </div>

                    <div className="w-full sm:w-64">
                        <p className="text-xs font-semibold uppercase tracking-wide text-text-700 mb-1.5">
                            Urutkan
                        </p>
                        <Select
                            name="sort"
                            value={sort}
                            onChange={(e) => handleSort(e.target.value)}
                            options={[
                                { value: "newest", label: "Terbaru" },
                                { value: "name_asc", label: "Nama A-Z" },
                                { value: "name_desc", label: "Nama Z-A" },
                                {
                                    value: "username_asc",
                                    label: "Username A-Z",
                                },
                                {
                                    value: "username_desc",
                                    label: "Username Z-A",
                                },
                            ]}
                            placeholderDisabled={false}
                        />
                    </div>

                    {search || role || sort !== "newest" ? (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={resetFilters}
                            className="h-10.5 lg:ml-auto"
                        >
                            <RotateCcw size={14} /> Reset
                        </Button>
                    ) : null}
                </div>
            </Card.Body>
        </Card>
    );
}

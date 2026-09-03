<?php

namespace App\Http\Services\User;

use App\Models\User;

class GetAllUserService
{
    public function handle(
        ?string $search = null,
        ?string $role = null,
        ?string $sort = 'created_at',
        ?string $order = 'desc',
        int $perPage = 10,
    ) {
        $allowedSorts = ['name', 'username', 'created_at'];
        $sort  = in_array($sort, $allowedSorts) ? $sort : 'created_at';
        $order = $order === 'asc' ? 'asc' : 'desc';

        return User::query()
            ->when($search, fn ($q) => $q->where('name', 'like', '%' . $search . '%')
                ->orWhere('username', 'like', '%' . $search . '%'))
            ->when($role, fn ($q) => $q->where('role', $role))
            ->orderBy($sort, $order)
            ->paginate($perPage)
            ->withQueryString();
    }
}

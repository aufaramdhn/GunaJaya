<?php

namespace App\Http\Services\Product;

use App\Models\Product;

class GetStaffProductService
{
    public function handle(?string $search = null, ?int $categoryId = null, int $perPage = 10)
    {
        return Product::query()
            ->with('category')
            ->when($search, fn ($q) => $q->where('name', 'like', '%' . $search . '%'))
            ->when($categoryId, fn ($q) => $q->where('category_id', $categoryId))
            ->latest()
            ->paginate($perPage, ['id', 'name', 'category_id', 'sell_price', 'is_available', 'image'])
            ->withQueryString();
    }
}

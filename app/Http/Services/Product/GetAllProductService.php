<?php

namespace App\Http\Services\Product;

use App\Models\Product;

class GetAllProductService
{
    public function handle(?string $search = null, ?int $categoryId = null, ?string $sort = 'created_at', ?string $order = 'desc', int $perPage = 10)
    {
        $allowedSorts = ['name', 'sell_price', 'buy_price', 'is_available', 'created_at'];
        $sort  = in_array($sort, $allowedSorts) ? $sort : 'created_at';
        $order = $order === 'asc' ? 'asc' : 'desc';

        return Product::query()
            ->with('category')
            ->when($search, fn ($q) => $q->where('name', 'like', '%' . $search . '%'))
            ->when($categoryId, fn ($q) => $q->where('category_id', $categoryId))
            ->orderBy($sort, $order)
            ->paginate($perPage)
            ->withQueryString();
    }
}

<?php

namespace App\Http\Services\Pos;

use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;

class GetPosProductService
{
    public function execute(?string $search): Collection
    {
        return Product::query()
            ->with('category')
            ->when($search, fn($q) => $q->where('name', 'like', "%{$search}%"))
            ->select('id', 'name', 'image', 'sell_price', 'buy_price', 'category_id', 'is_available')
            ->orderByDesc('is_available')
            ->orderBy('name')
            ->get();
    }
}
<?php

namespace App\Http\Services\Product;

use App\Models\Product;
use Illuminate\Database\Eloquent\Collection;

class GetUnavailableProductService
{
    public function execute(): Collection
    {
        return Product::where('is_available', false)
            ->with('category')
            ->get(['id', 'name', 'category_id']);
    }
}
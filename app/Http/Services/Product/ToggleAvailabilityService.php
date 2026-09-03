<?php

namespace App\Http\Services\Product;

use App\Models\Product;

class ToggleAvailabilityService
{
    public function handle(Product $product): Product
    {
        $product->update(['is_available' => !$product->is_available]);
        return $product;
    }
}

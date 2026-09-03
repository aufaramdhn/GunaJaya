<?php

namespace App\Http\Services\Pos;

use App\Models\Product;

class QuickAddProductService
{
    public function execute(array $data): Product
    {
        return Product::create([
            'name'         => $data['name'],
            'sell_price'   => $data['sell_price'],
            'buy_price'    => $data['buy_price'],
            'is_available' => true,
        ]);
    }
}
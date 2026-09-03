<?php

namespace App\Http\Services\Dashboard;

use App\Models\TransactionItems;
use Illuminate\Support\Collection;

class GetTopProductsService
{
    public function execute(): Collection
    {
        return TransactionItems::query()
            ->selectRaw('product_id, SUM(quantity) as qty_sold, SUM(subtotal) as revenue')
            ->with('product:id,name')
            ->groupBy('product_id')
            ->orderByDesc('qty_sold')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'id'       => $row->product_id,
                'name'     => $row->product?->name ?? 'Produk dihapus',
                'qty_sold' => (int) $row->qty_sold,
                'revenue'  => (int) $row->revenue,
            ]);
    }
}

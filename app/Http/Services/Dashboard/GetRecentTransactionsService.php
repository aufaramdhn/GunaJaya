<?php

namespace App\Http\Services\Dashboard;

use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Support\Collection;

class GetRecentTransactionsService
{
    public function execute(Carbon $start, Carbon $end): Collection
    {
        return Transaction::query()
            ->with('customer:id,name')
            ->whereBetween('created_at', [$start, $end])
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn ($t) => [
                'id'             => $t->id,
                'customer_name'  => $t->customer?->name,
                'payment_method' => $t->payment_method,
                'total'          => (int) $t->total,
                'created_at'     => $t->created_at?->toIso8601String(),
            ]);
    }
}

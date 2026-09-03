<?php

namespace App\Http\Services\Transaction;

use App\Models\Transaction;
use App\Models\User;

class GetTransactionLogService
{
    public function handle(array $filters, User $user): array
    {
        [$start, $end] = [$filters['start'], $filters['end']];

        $allowedSorts = ['created_at', 'total'];
        $sort  = in_array($filters['sort'], $allowedSorts) ? $filters['sort'] : 'created_at';
        $order = $filters['order'] === 'asc' ? 'asc' : 'desc';

        // Stats query — no eager loads needed
        $statsQuery = Transaction::query()
            ->whereBetween('created_at', [$start, $end])
            ->when($filters['method'], fn ($q) => $q->where('payment_method', $filters['method']))
            ->when($filters['cashier'], fn ($q) => $q->where('user_id', $filters['cashier']))
            ->when($filters['search'], fn ($q) => $q
                ->where(fn ($q) => $q
                    ->where('id', 'like', '%' . $filters['search'] . '%')
                    ->orWhereHas('customer', fn ($q) => $q->where('name', 'like', '%' . $filters['search'] . '%'))
                )
            );

        $stats = [
            'count'            => (clone $statsQuery)->count(),
            'total_pendapatan' => (int) (clone $statsQuery)->sum('total'),
            'total_laba'       => $user->isAdmin() ? (int) (clone $statsQuery)->sum('profit') : null,
            'kasbon_count'     => (int) (clone $statsQuery)->where('payment_method', 'kasbon')->count(),
        ];

        // List query — with eager loads
        $paginator = Transaction::query()
            ->with(['user:id,name', 'customer:id,name', 'items'])
            ->whereBetween('created_at', [$start, $end])
            ->when($filters['method'], fn ($q) => $q->where('payment_method', $filters['method']))
            ->when($filters['cashier'], fn ($q) => $q->where('user_id', $filters['cashier']))
            ->when($filters['search'], fn ($q) => $q
                ->where(fn ($q) => $q
                    ->where('id', 'like', '%' . $filters['search'] . '%')
                    ->orWhereHas('customer', fn ($q) => $q->where('name', 'like', '%' . $filters['search'] . '%'))
                )
            )
            ->orderBy($sort, $order)
            ->paginate($filters['per_page'])
            ->withQueryString();

        $isAdmin = $user->isAdmin();

        $paginator->getCollection()->transform(fn ($t) => [
            'id'                 => $t->id,
            'created_at'         => $t->created_at?->toIso8601String(),
            'payment_method'     => $t->payment_method,
            'total'              => (int) $t->total,
            'profit'             => $isAdmin ? (int) $t->profit : null,
            'paid_amount'        => (int) $t->paid_amount,
            'change_amount'      => (int) $t->change_amount,
            'transfer_reference' => $t->transfer_reference,
            'user'               => ['name' => $t->user?->name],
            'customer'           => $t->customer ? ['name' => $t->customer->name] : null,
            'items'              => $t->items->map(fn ($i) => [
                'product_name' => $i->product_name,
                'sell_price'   => (int) $i->sell_price,
                'quantity'     => (int) $i->quantity,
                'subtotal'     => (int) $i->subtotal,
            ]),
        ]);

        return [
            'transactions'      => $paginator,
            'transaction_stats' => $stats,
        ];
    }
}

<?php

namespace App\Http\Services\Customer;

use App\Models\Customer;

class GetAllCustomerService
{
    public function handle(
        ?string $search = null,
        ?string $debtStatus = null,
        ?string $sort = 'created_at',
        ?string $order = 'desc',
        int $perPage = 10,
    ) {
        $allowedSorts = ['name', 'created_at', 'debt'];
        $sort  = in_array($sort, $allowedSorts) ? $sort : 'created_at';
        $order = $order === 'asc' ? 'asc' : 'desc';

        $query = Customer::query()
            ->when($search, fn ($q) => $q->where('name', 'like', '%' . $search . '%')
                ->orWhere('phone', 'like', '%' . $search . '%'))
            ->when($debtStatus === 'has_debt', fn ($q) => $q->whereHas('debts', fn ($q) => $q->where('status', 'Berjalan')))
            ->when($debtStatus === 'no_debt', fn ($q) => $q->whereDoesntHave('debts', fn ($q) => $q->where('status', 'Berjalan')))
            ->withCount([
                'debts as debt_total_count',
                'debts as debt_active_count' => fn ($q) => $q->where('status', 'Berjalan'),
            ])
            ->withSum(
                ['debts as debt_total_amount' => fn ($q) => $q->where('status', 'Berjalan')],
                'total_amount'
            )
            ->withSum(
                ['debts as debt_paid_amount' => fn ($q) => $q->where('status', 'Berjalan')],
                'paid_amount'
            );

        if ($sort === 'debt') {
            $query->orderBy('debt_total_amount', $order);
        } else {
            $query->orderBy($sort, $order);
        }

        return tap($query->paginate($perPage)->withQueryString(), function ($paginator) {
            $paginator->getCollection()->transform(function ($customer) {
                $customer->debt_unpaid_amount = max(
                    0,
                    ($customer->debt_total_amount ?? 0) - ($customer->debt_paid_amount ?? 0),
                );
                unset($customer->debt_total_amount, $customer->debt_paid_amount);
                return $customer;
            });
        });
    }
}

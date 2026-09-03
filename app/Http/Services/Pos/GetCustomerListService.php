<?php

namespace App\Http\Services\Pos;

use App\Models\Customer;
use Illuminate\Support\Collection;

class GetCustomerListService
{
    public function execute(): Collection
    {
        return Customer::select('id', 'name', 'phone')
            ->withSum(
                ['debts as debt' => fn ($q) => $q->where('status', 'Berjalan')],
                'total_amount'
            )
            ->withSum(
                ['debts as debt_paid' => fn ($q) => $q->where('status', 'Berjalan')],
                'paid_amount'
            )
            ->orderBy('name')
            ->get()
            ->map(function ($customer) {
                $customer->debt = max(0, ($customer->debt ?? 0) - ($customer->debt_paid ?? 0));
                unset($customer->debt_paid);
                return $customer;
            });
    }
}
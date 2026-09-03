<?php

namespace App\Http\Services\Debt;

use App\Models\Customer;

class GetCustomerDebtsService
{
    public function handle(Customer $customer)
    {
        return $customer->debts()
            ->with(['installments.payments', 'transaction.items'])
            ->latest()
            ->get();
    }
}

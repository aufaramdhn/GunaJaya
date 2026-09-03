<?php

namespace App\Http\Services\Customer;

use App\Models\Customer;

class GetCustomerTransactionsService
{
    public function handle(Customer $customer)
    {
        return $customer->transactions()
            ->with(['items', 'user:id,name'])
            ->latest()
            ->limit(50)
            ->get();
    }
}

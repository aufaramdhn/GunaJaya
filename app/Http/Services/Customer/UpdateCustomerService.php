<?php

namespace App\Http\Services\Customer;

use App\Models\Customer;

class UpdateCustomerService
{
    public function handle(Customer $customer, array $data): Customer
    {
        $customer->update($data);
        return $customer->fresh();
    }
}

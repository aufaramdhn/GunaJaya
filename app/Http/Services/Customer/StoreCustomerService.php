<?php

namespace App\Http\Services\Customer;

use App\Models\Customer;

class StoreCustomerService
{
    public function handle(array $data): Customer
    {
        return Customer::create($data);
    }
}

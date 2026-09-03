<?php

namespace App\Http\Services\Customer;
use App\Models\Customer;

class QuickAddCustomerService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function handle(array $data): Customer
    {
        return Customer::create([
            'name'    => $data['name'],
            'phone'   => $data['phone'] ?? null,
            'address' => $data['address'] ?? null,
            'notes'   => $data['notes'] ?? null,
        ]);
    }
}

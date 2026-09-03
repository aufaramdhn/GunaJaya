<?php

namespace Database\Factories;

use App\Models\Customer;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TransactionFactory extends Factory
{
    public function definition(): array
    {
        $buyPrice  = fake()->numberBetween(10000, 500000);
        $sellPrice = $buyPrice + fake()->numberBetween(5000, 100000);
        $qty       = fake()->numberBetween(1, 10);

        return [
            'user_id'     => User::inRandomOrder()->first()?->id,
            'customer_id' => fake()->optional(0.7)->randomElement(
                Customer::pluck('id')->toArray()
            ),
            'total'  => $sellPrice * $qty,
            'profit' => ($sellPrice - $buyPrice) * $qty,
            'created_at' => fake()->dateTimeBetween('-7 days', 'now'),
            'updated_at' => now(),
        ];
    }
}
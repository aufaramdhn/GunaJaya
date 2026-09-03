<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $buyPrice = fake()->numberBetween(5, 500) * 1000;

        return [
            'name' => fake()->words(3, true),
            'category_id' => Category::inRandomOrder()->value('id'),
            'buy_price' => $buyPrice,
            'sell_price' => $buyPrice + fake()->numberBetween(1, 100) * 1000,
            // 'is_available' => fake()->boolean(85),
            'is_available' => true,
        ];
    }
}

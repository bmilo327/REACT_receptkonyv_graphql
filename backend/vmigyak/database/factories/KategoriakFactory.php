<?php

namespace Database\Factories;

use App\Models\Kategoriak;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Kategoriak>
 */
class KategoriakFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nev' => fake()->unique()->word(),
        ];
    }
}

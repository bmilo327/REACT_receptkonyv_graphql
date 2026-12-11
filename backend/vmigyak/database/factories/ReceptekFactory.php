<?php

namespace Database\Factories;

use App\Models\Kategoriak;
use App\Models\Receptek;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Receptek>
 */
class ReceptekFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nev' => fake()->words(3, true),
            'kat_id' => fake()->numberBetween(1, 4),
            'kep_eleresi_ut' => 'images/' . fake()->word() . '.jpg',
            'leiras' => fake()->sentence(),
        ];
    }
}

<?php

namespace Database\Seeders;

use App\Models\Kategoriak;
use App\Models\Receptek;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        //'nev'
        Kategoriak::factory()->createMany([
            ['nev' => 'főétel'],
            ['nev' => 'leves'],
            ['nev' => 'édesség'],
            ['nev' => 'saláta'],
        ]);

        //'nev','kat_id','kep_eleresi_ut','leiras'
        Receptek::factory()->createMany([
            ['nev' => 'Gulyásleves', 'leiras' => 'Hagyományos magyar marhahúsleves paprikával és burgonyával.', 'kat_id' => 2, 'kep_eleresi_ut' => 'kepek/gulyasleves.jpg'],
            ['nev' => 'Rántott hús', 'leiras' => 'Panírozott, olajban kisütött szelet, köretekkel tálalva.', 'kat_id' => 1, 'kep_eleresi_ut' => 'kepek/rantott_hus.jpg'],
            ['nev' => 'Palacsinta', 'leiras' => 'Vékony, édes tésztalap lekvárral vagy kakaóval töltve.', 'kat_id' => 3, 'kep_eleresi_ut' => 'kepek/palacsinta.jpg'],
        ]);

    }
}

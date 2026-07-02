<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     *
     * Creates the initial administrator account for the foundation.
     * Credentials: admin@teachcraft.local / AdminPassword123
     */
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@teachcraft.local'],
            [
                'name' => 'Administrator',
                'password' => bcrypt('AdminPassword123'),
                'role' => User::ROLE_ADMIN,
            ]
        );
    }
}

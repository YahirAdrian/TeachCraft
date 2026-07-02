<?php

namespace Database\Seeders;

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
        $this->call([
            AdminUserSeeder::class,
        ]);

        User::factory()->create([
            'name' => 'Test Teacher',
            'email' => 'teacher@teachcraft.local',
            'password' => bcrypt('TeacherPassword123'),
            'role' => User::ROLE_TEACHER,
        ]);
    }
}

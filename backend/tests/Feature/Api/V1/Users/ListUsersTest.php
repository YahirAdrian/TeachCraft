<?php

namespace Tests\Feature\Api\V1\Users;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ListUsersTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_list_users(): void
    {
        $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
        $teacher = User::factory()->create(['role' => User::ROLE_TEACHER]);
        Sanctum::actingAs($admin);

        $response = $this->getJson('/api/v1/users');

        $response->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonFragment(['role' => $admin->role])
            ->assertJsonFragment(['role' => $teacher->role]);
    }
}

<?php

namespace Tests\Feature\Api\V1\Users;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ListUsersAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_teacher_cannot_list_users(): void
    {
        $teacher = User::factory()->create(['role' => User::ROLE_TEACHER]);
        Sanctum::actingAs($teacher);

        $response = $this->getJson('/api/v1/users');

        $response->assertForbidden();
    }

    public function test_guest_cannot_list_users(): void
    {
        $response = $this->getJson('/api/v1/users');

        $response->assertUnauthorized();
    }
}

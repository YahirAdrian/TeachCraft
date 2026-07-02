<?php

namespace Tests\Unit\Policies;

use App\Models\User;
use App\Policies\UserPolicy;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserPolicyTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_any_user(): void
    {
        $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
        $policy = new UserPolicy();

        $this->assertTrue($policy->viewAny($admin));
    }

    public function test_teacher_cannot_view_any_user(): void
    {
        $teacher = User::factory()->create(['role' => User::ROLE_TEACHER]);
        $policy = new UserPolicy();

        $this->assertFalse($policy->viewAny($teacher));
    }
}

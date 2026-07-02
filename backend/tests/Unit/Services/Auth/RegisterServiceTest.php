<?php

namespace Tests\Unit\Services\Auth;

use App\Models\User;
use App\Services\Auth\RegisterService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class RegisterServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_creates_teacher_user(): void
    {
        $service = app(RegisterService::class);

        $user = $service->register([
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'SecurePassword123',
        ]);

        $this->assertInstanceOf(User::class, $user);
        $this->assertEquals('jane@example.com', $user->email);
        $this->assertEquals(User::ROLE_TEACHER, $user->role);
        $this->assertTrue(Hash::check('SecurePassword123', $user->password));
    }
}

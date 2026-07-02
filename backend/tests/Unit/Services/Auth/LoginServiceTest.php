<?php

namespace Tests\Unit\Services\Auth;

use App\Models\User;
use App\Services\Auth\LoginService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class LoginServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_returns_user_for_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'jane@example.com',
            'password' => Hash::make('SecurePassword123'),
        ]);

        $service = app(LoginService::class);
        $result = $service->login([
            'email' => 'jane@example.com',
            'password' => 'SecurePassword123',
        ]);

        $this->assertNotNull($result);
        $this->assertTrue($result->is($user));
    }

    public function test_login_returns_null_for_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'jane@example.com',
            'password' => Hash::make('SecurePassword123'),
        ]);

        $service = app(LoginService::class);
        $result = $service->login([
            'email' => 'jane@example.com',
            'password' => 'WrongPassword123',
        ]);

        $this->assertNull($result);
    }
}

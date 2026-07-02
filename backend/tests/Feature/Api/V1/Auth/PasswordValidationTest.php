<?php

namespace Tests\Feature\Api\V1\Auth;

use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class PasswordValidationTest extends TestCase
{
    use RefreshDatabase;

    #[DataProvider('invalidPasswordProvider')]
    public function test_password_must_meet_complexity_requirements(string $password): void
    {
        $response = $this->postJson('/api/v1/auth/register', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => $password,
            'password_confirmation' => $password,
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['password']);
    }

    public static function invalidPasswordProvider(): array
    {
        return [
            'too short' => ['Short1'],
            'no uppercase' => ['lowercase123'],
            'no lowercase' => ['UPPERCASE123'],
            'no number' => ['NoNumbersHere'],
        ];
    }

    public function test_valid_password_is_accepted(): void
    {
        $response = $this->postJson('/api/v1/auth/register', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'SecurePassword123',
            'password_confirmation' => 'SecurePassword123',
        ]);

        $response->assertCreated();
    }
}

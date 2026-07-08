<?php

namespace App\Services\Auth;

use App\Models\User;
use Illuminate\Hashing\HashManager;

class RegisterService
{
    public function __construct(
        private readonly HashManager $hash
    ) {
        //
    }

    /**
     * Register a new teacher account.
     *
     * @param  array<string, string>  $data
     */
    public function register(array $data): User
    {
        return User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $this->hash->make($data['password']),
            'role' => User::ROLE_TEACHER,
        ]);
    }
}

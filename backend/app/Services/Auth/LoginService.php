<?php

namespace App\Services\Auth;

use App\Models\User;
use Illuminate\Contracts\Auth\Guard;

class LoginService
{
    public function __construct(
        private readonly Guard $auth
    ) {
        //
    }

    /**
     * Attempt to authenticate a user and return them on success.
     *
     * @param  array<string, string>  $credentials
     */
    public function login(array $credentials): ?User
    {
        if (! $this->auth->attempt($credentials)) {
            return null;
        }

        /** @var User $user */
        $user = $this->auth->user();

        return $user;
    }
}

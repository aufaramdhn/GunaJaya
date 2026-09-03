<?php

namespace App\Http\Services\Auth;

use Illuminate\Support\Facades\Auth;

class LoginService
{
    public function authenticate(array $credentials, bool $remember = false): bool
    {
        $credentials['is_active'] = true;

        return Auth::attempt($credentials, $remember);
    }
}

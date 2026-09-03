<?php

namespace App\Http\Services\User;

use App\Models\User;

class StoreUserService
{
    public function handle(array $data): User
    {
        return User::create($data);
    }
}

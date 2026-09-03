<?php

namespace App\Http\Services\User;

use App\Models\User;

class UpdateUserService
{
    public function handle(User $user, array $data): User
    {
        $user->update($data);
        return $user;
    }
}

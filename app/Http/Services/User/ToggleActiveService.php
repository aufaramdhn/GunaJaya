<?php

namespace App\Http\Services\User;

use App\Models\User;

class ToggleActiveService
{
    public function handle(User $user): User
    {
        $user->update(['is_active' => !$user->is_active]);
        return $user;
    }
}

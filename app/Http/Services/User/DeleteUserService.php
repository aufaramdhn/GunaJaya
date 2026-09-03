<?php

namespace App\Http\Services\User;

use App\Models\User;

class DeleteUserService
{
    public function handle(User $user): void
    {
        $user->delete();
    }
}

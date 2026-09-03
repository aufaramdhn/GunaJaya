<?php

namespace App\Http\Services\User;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class ChangePasswordService
{
    public function handle(User $user, string $password): void
    {
        $user->update(['password' => Hash::make($password)]);
    }
}

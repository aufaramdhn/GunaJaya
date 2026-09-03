<?php

namespace App\Http\Services\Profile;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class ChangeProfilePasswordService
{
    public function handle(User $user, string $newPassword): void
    {
        $user->update(['password' => Hash::make($newPassword)]);
    }
}

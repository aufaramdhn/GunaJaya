<?php

namespace App\Http\Services\Profile;

use App\Models\User;

class UpdateProfileService
{
    public function handle(User $user, array $data): User
    {
        $user->update([
            'name' => $data['name'],
            'username' => $data['username'],
        ]);
        return $user;
    }
}

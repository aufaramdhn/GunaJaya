<?php

namespace App\Http\Controllers;
use App\Http\Services\Profile\ChangeProfilePasswordService;
use App\Http\Services\Profile\UpdateProfileService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function __construct(
        private UpdateProfileService $updateProfileService,
        private ChangeProfilePasswordService $changeProfilePasswordService,
    ) {}

    public function edit()
    {
        return Inertia::render('Dashboard/Profile/Profile', [
            'user' => Auth::user(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username,' . Auth::id()],
        ]);

        $this->updateProfileService->handle(Auth::user(), $validated);

        return back()->with('success', 'Profil berhasil diperbarui.');
    }

    public function changePassword(Request $request)
    {
        $request->validate([
            'current_password' => ['required', function ($attribute, $value, $fail) {
                if (!Hash::check($value, Auth::user()->password)) {
                    $fail('Kata sandi lama tidak sesuai.');
                }
            }],
            'password' => ['required', Password::min(8), 'confirmed'],
        ]);

        $this->changeProfilePasswordService->handle(
            Auth::user(),
            $request->password,
        );

        return back()->with('success', 'Password berhasil diubah.');
    }
}

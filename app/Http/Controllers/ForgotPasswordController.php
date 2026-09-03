<?php

namespace App\Http\Controllers;

use App\Http\Services\Auth\ForgotPasswordService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class ForgotPasswordController extends Controller
{
    public function __construct(
        private ForgotPasswordService $forgotPasswordService,
    ) {}

    public function show()
    {
        return Inertia::render('Auth/ForgotPassword');
    }

    public function checkUsername(Request $request)
    {
        $request->validate([
            'username' => ['required', 'string'],
        ]);

        $user = $this->forgotPasswordService->findByUsername($request->username);

        if (!$user) {
            return back()->withErrors([
                'username' => 'Username tidak ditemukan.',
            ]);
        }

        return back()->with('verified_user_id', $user->id);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'password' => ['required', Password::min(8), 'confirmed'],
        ]);

        $user = $this->forgotPasswordService->findByUsername(
            \App\Models\User::findOrFail($request->user_id)->username
        );

        $this->forgotPasswordService->resetPassword($user, $request->password);

        return redirect('/login')->with('success', 'Password berhasil diubah. Silakan login.');
    }
}

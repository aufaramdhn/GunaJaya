<?php

namespace App\Http\Controllers;

use App\Http\Services\Auth\LoginService;
use App\Http\Services\Auth\LogoutService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function __construct(
        private LoginService $loginService,
        private LogoutService $logoutService,
    ) {}

    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required'],
        ]);

        if (!$this->loginService->authenticate($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'username' => 'Username atau password salah.',
            ])->onlyInput('username');
        }

        $request->session()->regenerate();

        $redirectTo = $request->user()->isAdmin() ? '/dashboard' : '/pos';

        return redirect()->intended($redirectTo)->with('success', 'Login berhasil');
    }

    public function logout(Request $request)
    {
        $this->logoutService->logout($request);

        return redirect('/login')->with('success', 'Logout berhasil');
    }
}

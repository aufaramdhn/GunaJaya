<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user || !in_array($user->role, $roles)) {
            if ($request->header('X-Inertia')) {
                abort(403, 'Anda tidak memiliki akses ke halaman ini.');
            }

            return redirect('/login');
        }

        return $next($request);
    }
}

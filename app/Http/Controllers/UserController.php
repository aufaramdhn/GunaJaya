<?php

namespace App\Http\Controllers;

use App\Http\Services\User\DeleteUserService;
use App\Http\Services\User\GetAllUserService;
use App\Http\Services\User\ChangePasswordService;
use App\Http\Services\User\StoreUserService;
use App\Http\Services\User\ToggleActiveService;
use App\Http\Services\User\UpdateUserService;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class UserController extends Controller
{
    public function __construct(
        private GetAllUserService $getAllUserService,
        private StoreUserService $storeUserService,
        private UpdateUserService $updateUserService,
        private DeleteUserService $deleteUserService,
        private ToggleActiveService $toggleActiveService,
        private ChangePasswordService $changePasswordService,
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('Dashboard/Users/User', [
            'users' => $this->getAllUserService->handle(
                $request->query('search'),
                $request->query('role'),
                $request->query('sort', 'created_at'),
                $request->query('order', 'desc'),
                max(1, (int) $request->query('per_page', 10)),
            ),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username'],
            'password' => ['required', Password::min(8)],
            'role' => ['required', 'in:admin,staff'],
        ]);

        $this->storeUserService->handle($validated);

        return back()->with('success', 'Staff berhasil ditambahkan.');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', Rule::unique('users')->ignore($user->id)],
            'role' => ['required', 'in:admin,staff'],
        ]);

        $this->updateUserService->handle($user, $validated);

        return back()->with('success', 'Data staff berhasil diperbarui.');
    }

    public function destroy(User $user)
    {
        if ($this->isSelf($user)) {
            return back()->with('error', 'Tidak bisa menghapus akun sendiri.');
        }

        if ($this->isLastActiveAdmin($user)) {
            return back()->with('error', 'Tidak bisa menghapus admin terakhir yang aktif.');
        }

        $this->deleteUserService->handle($user);

        return back()->with('success', 'Staff berhasil dihapus.');
    }

    public function bulkDestroy(Request $request)
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:users,id'],
        ]);

        $users = User::whereIn('id', $validated['ids'])->get();

        $deletable = $users->reject(fn (User $user) => $this->isSelf($user));

        $activeAdminCount = User::where('role', 'admin')->where('is_active', true)->count();
        $activeAdminsInBatch = $deletable->where('role', 'admin')->where('is_active', true)->count();

        if ($activeAdminCount > 0 && $activeAdminsInBatch >= $activeAdminCount) {
            $deletable = $deletable->reject(fn (User $user) => $user->role === 'admin' && $user->is_active);
        }

        if ($deletable->isEmpty()) {
            return back()->with('error', 'Tidak ada pengguna yang bisa dihapus. Akun sendiri dan admin aktif terakhir tidak dapat dihapus.');
        }

        User::whereIn('id', $deletable->pluck('id'))->delete();

        $skipped = $users->count() - $deletable->count();
        $message = $deletable->count() . ' pengguna berhasil dihapus.';
        if ($skipped > 0) {
            $message .= " {$skipped} pengguna dilewati (akun sendiri atau admin aktif terakhir).";
        }

        return back()->with('success', $message);
    }

    public function toggleActive(User $user)
    {
        if ($user->is_active) {
            if ($this->isSelf($user)) {
                return back()->with('error', 'Tidak bisa menonaktifkan akun sendiri.');
            }

            if ($this->isLastActiveAdmin($user)) {
                return back()->with('error', 'Tidak bisa menonaktifkan admin terakhir yang aktif.');
            }
        }

        $this->toggleActiveService->handle($user);

        $status = $user->fresh()->is_active ? 'diaktifkan' : 'dinonaktifkan';

        return back()->with('success', "Staff berhasil {$status}.");
    }

    public function changePassword(User $user)
    {
        $newPassword = 'staff1234';

        $this->changePasswordService->handle($user, $newPassword);

        return back()->with('success', "Password berhasil direset menjadi: {$newPassword}");
    }

    private function isSelf(User $user): bool
    {
        return $user->id === auth()->id();
    }

    private function isLastActiveAdmin(User $user): bool
    {
        return $user->role === 'admin'
            && $user->is_active
            && User::where('role', 'admin')->where('is_active', true)->count() <= 1;
    }
}

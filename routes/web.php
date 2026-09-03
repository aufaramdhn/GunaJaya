<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DebtController;
use App\Http\Controllers\ForgotPasswordController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// Guest only
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);

    Route::get('/forgot-password', [ForgotPasswordController::class, 'show'])->name('forgot-password');
    Route::post('/forgot-password/check', [ForgotPasswordController::class, 'checkUsername'])->name('forgot-password.check');
    Route::post('/forgot-password/reset', [ForgotPasswordController::class, 'resetPassword'])->name('forgot-password.reset');
});

// Authenticated only
Route::middleware('auth')->group(function () {
    Route::get('/', function () {
        $user = Auth::user();
        return $user->isAdmin() ? redirect()->route('dashboard') : redirect()->route('pos.index');
    });
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Manajemen Profil Pribadi (Semua user)
    Route::get('/dashboard/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::put('/dashboard/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::put('/dashboard/profile/password', [ProfileController::class, 'changePassword'])->name('profile.change-password');

    // Manajemen Pengguna (Admin only)
    Route::middleware('role:admin')->group(function () {
        Route::get('/dashboard/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/dashboard/users', [UserController::class, 'store'])->name('users.store');
        Route::put('/dashboard/users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('/dashboard/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        Route::post('/dashboard/users/bulk-delete', [UserController::class, 'bulkDestroy'])->name('users.bulk-destroy');
        Route::patch('/dashboard/users/{user}/toggle-active', [UserController::class, 'toggleActive'])->name('users.toggle-active');
        Route::post('/dashboard/users/{user}/reset-password', [UserController::class, 'changePassword'])->name('users.reset-password');
    });

    // Produk (Admin only: delete, bulk-delete, toggle-available)
    Route::get('/dashboard/products', [ProductController::class, 'index'])->name('products.index');
    Route::post('/dashboard/products', [ProductController::class, 'store'])->name('products.store');
    Route::put('/dashboard/products/{product}', [ProductController::class, 'update'])->name('products.update');
    Route::middleware('role:admin')->group(function () {
        Route::delete('/dashboard/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
        Route::post('/dashboard/products/bulk-delete', [ProductController::class, 'bulkDestroy'])->name('products.bulk-destroy');
        Route::patch('/dashboard/products/{product}/toggle-available', [ProductController::class, 'toggleAvailable'])->name('products.toggle-available');
    });

    // Kategori Barang (Admin only)
    Route::middleware('role:admin')->group(function () {
        Route::get('/dashboard/categories', [CategoryController::class, 'index'])->name('categories.index');
        Route::post('/dashboard/categories', [CategoryController::class, 'store'])->name('categories.store');
        Route::put('/dashboard/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
        Route::delete('/dashboard/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');
        Route::post('/dashboard/categories/bulk-delete', [CategoryController::class, 'bulkDestroy'])->name('categories.bulk-destroy');
        Route::patch('/dashboard/categories/{category}/toggle-active', [CategoryController::class, 'toggleActive'])->name('categories.toggle-active');
    });

    // Transaksi (log riwayat, admin + staf)
    Route::get('/dashboard/transactions', [TransactionController::class, 'index'])->name('transactions.index');

    // Pelanggan
    Route::get('/dashboard/customers', [CustomerController::class, 'index'])->name('customers.index');
    Route::post('/dashboard/customers', [CustomerController::class, 'store'])->name('customers.store');
    Route::put('/dashboard/customers/{customer}', [CustomerController::class, 'update'])->name('customers.update');
    Route::middleware('role:admin')->group(function () {
        Route::delete('/dashboard/customers/{customer}', [CustomerController::class, 'destroy'])->name('customers.destroy');
        Route::post('/dashboard/customers/bulk-delete', [CustomerController::class, 'bulkDestroy'])->name('customers.bulk-destroy');
    });

    // Hutang Pelanggan
    Route::get('/dashboard/customers/{customer}/debts', [DebtController::class, 'index'])->name('debts.index');
    Route::post('/dashboard/customers/{customer}/debts', [DebtController::class, 'store'])->name('debts.store');
    Route::patch('/dashboard/installments/{installment}/pay', [DebtController::class, 'payInstallment'])->name('installments.pay');

    // Riwayat Transaksi Pelanggan
    Route::get('/dashboard/customers/{customer}/transactions', [CustomerController::class, 'transactions'])->name('customers.transactions');

    // POS
    // Route::get('/pos', [PosController::class, 'index'])->name('pos.index');
    // Route::get('/pos/products/search', [PosController::class, 'searchProduct'])->name('pos.products.search');
    // Route::post('/pos/products/quick-add', [PosController::class, 'quickAdd'])->name('pos.products.quick-add');
    // Route::post('/pos/checkout', [PosController::class, 'checkout'])->name('pos.checkout');

    // POS
    Route::get('/pos', [PosController::class, 'index'])->name('pos.index');
    Route::post('/dashboard/items/quick-add', [PosController::class, 'quickAddProduct'])->name('pos.quick-add-product');
    Route::post('/pos/customers/quick-add', [PosController::class, 'quickAddCustomer'])->name('pos.quick-add-customer');
    Route::post('/pos/transactions', [PosController::class, 'checkout'])->name('pos.checkout');
});
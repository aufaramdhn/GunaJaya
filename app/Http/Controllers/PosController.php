<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Services\Pos\GetPosProductService;
use App\Http\Services\Pos\GetCustomerListService;
use App\Http\Services\Pos\QuickAddProductService;
use App\Http\Services\Pos\CreateTransactionService;
use App\Http\Services\Customer\QuickAddCustomerService;

class PosController extends Controller
{
    public function __construct(
        protected GetPosProductService $getPosProductService,
        protected GetCustomerListService $getCustomerListService,
        protected QuickAddProductService $quickAddProductService,
        protected CreateTransactionService $createTransactionService,
        protected QuickAddCustomerService $quickAddCustomerService,
    ) {}

    public function index(Request $request)
    {
        return Inertia::render('Pos/Pos', [
            'items'     => $this->getPosProductService->execute($request->query('search')),
            'customers' => $this->getCustomerListService->execute(),
        ]);
    }
 
    public function quickAddProduct(Request $request)
    {
        $user = Auth::user();
        $buyPriceRules = $user->isAdmin() ? ['required', 'integer', 'min:0'] : ['nullable', 'integer', 'min:0'];

        $validated = $request->validate([
            'name'       => ['required', 'string', 'max:255'],
            'buy_price'  => $buyPriceRules,
            'sell_price' => ['required', 'integer', 'min:0'],
        ]);

        if ($user->isStaff()) {
            $validated['buy_price'] = 0;
        }
 
        $product = $this->quickAddProductService->execute($validated);
 
        return back()->with([
            'success' => 'Barang berhasil ditambahkan.',
            'item'    => $product,
        ]);
    }

    public function quickAddCustomer(Request $request)
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:255'],
            'phone'   => ['required', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
            'notes'   => ['nullable', 'string', 'max:1000'],
        ]);
 
        $customer = $this->quickAddCustomerService->handle($validated);
 
        return back()->with([
            'success'  => 'Pelanggan berhasil ditambahkan.',
            'customer' => $customer,
        ]);
    }
 
    public function checkout(Request $request)
    {
        $validated = $request->validate([
            'payment_method'       => ['required', 'in:cash,transfer,kasbon'],
            'amount_paid'          => ['required', 'integer', $request->input('payment_method') === 'kasbon' ? 'min:0' : 'min:1'],
            'transfer_reference'   => ['nullable', 'string', 'max:255'],
            'dp_payment_method'    => ['nullable', 'in:cash,transfer'],
            'customer_id'          => [
                $request->input('payment_method') === 'kasbon' ? 'required' : 'nullable',
                'exists:customers,id',
            ],
            'items'                => ['required', 'array', 'min:1'],
            'items.*.id'           => ['nullable', 'integer'],
            'items.*.name'         => ['required', 'string'],
            'items.*.sell_price'   => ['required', 'integer', 'min:0'],
            'items.*.buy_price'    => ['nullable', 'integer', 'min:0'],
            'items.*.qty'          => ['required', 'integer', 'min:1'],
        ], [
            'customer_id.required' => 'Pelanggan wajib dipilih untuk transaksi hutang.',
        ]);

        if ($validated['payment_method'] === 'transfer') {
            $total = collect($validated['items'])->sum(fn ($i) => $i['sell_price'] * $i['qty']);
            if ($validated['amount_paid'] < $total) {
                return back()->withErrors(['amount_paid' => 'Jumlah bayar transfer harus sama atau lebih dari total.']);
            }
        }

        $itemIds = collect($validated['items'])->pluck('id')->filter()->unique()->values()->all();
        if (!empty($itemIds)) {
            $unavailable = \App\Models\Product::whereIn('id', $itemIds)
                ->where('is_available', false)
                ->pluck('name');

            if ($unavailable->isNotEmpty()) {
                return back()->withErrors([
                    'items' => 'Barang berikut sudah tidak tersedia: ' . $unavailable->join(', ') . '.',
                ]);
            }
        }

        $transaction = $this->createTransactionService->execute($validated, $request->user()->id);
        $transaction->load('user', 'customer');

        return back()->with([
            'success'     => 'Transaksi berhasil disimpan.',
            'transaction' => $transaction,
        ]);
    }
}
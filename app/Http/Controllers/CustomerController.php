<?php

namespace App\Http\Controllers;

use App\Http\Services\Customer\DeleteCustomerService;
use App\Http\Services\Customer\GetAllCustomerService;
use App\Http\Services\Customer\GetCustomerTransactionsService;
use App\Http\Services\Customer\StoreCustomerService;
use App\Http\Services\Customer\UpdateCustomerService;
use App\Models\Customer;
use App\Models\Debt;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function __construct(
        private GetAllCustomerService $getAllCustomerService,
        private StoreCustomerService $storeCustomerService,
        private UpdateCustomerService $updateCustomerService,
        private DeleteCustomerService $deleteCustomerService,
        private GetCustomerTransactionsService $getCustomerTransactionsService,
    ) {}

    public function index(Request $request)
    {
        $total    = Customer::count();
        $withDebt = Customer::whereHas('debts', fn ($q) => $q->where('status', 'Berjalan'))->count();
        $totalUnpaid = Debt::where('status', 'Berjalan')
            ->selectRaw('COALESCE(SUM(total_amount - paid_amount), 0) as total_sisa')
            ->value('total_sisa');

        return Inertia::render('Dashboard/Customer/Customer', [
            'customers' => $this->getAllCustomerService->handle(
                $request->query('search'),
                $request->query('debt_status'),
                $request->query('sort', 'created_at'),
                $request->query('order', 'desc'),
                max(1, (int) $request->query('per_page', 10)),
            ),
            'customer_stats' => [
                'total'        => $total,
                'with_debt'    => $withDebt,
                'without_debt' => $total - $withDebt,
                'total_unpaid' => (float) $totalUnpaid,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $this->storeCustomerService->handle($validated);

        return back()->with('success', 'Pelanggan berhasil ditambahkan.');
    }

    public function update(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:1000'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $this->updateCustomerService->handle($customer, $validated);

        return back()->with('success', 'Data pelanggan berhasil diperbarui.');
    }

    public function destroy(Customer $customer)
    {
        $this->deleteCustomerService->handle($customer);

        return back()->with('success', 'Pelanggan berhasil dihapus.');
    }

    public function transactions(Customer $customer)
    {
        return response()->json(
            $this->getCustomerTransactionsService->handle($customer)
        );
    }

    public function bulkDestroy(Request $request)
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'exists:customers,id'],
        ]);

        Customer::whereIn('id', $validated['ids'])->delete();

        return back()->with('success', count($validated['ids']) . ' pelanggan berhasil dihapus.');
    }
}

<?php

namespace App\Http\Controllers;

use App\Http\Services\Debt\GetCustomerDebtsService;
use App\Http\Services\Debt\PayInstallmentService;
use App\Http\Services\Debt\StoreDebtService;
use App\Models\Customer;
use App\Models\Installment;
use Illuminate\Http\Request;

class DebtController extends Controller
{
    public function __construct(
        private GetCustomerDebtsService $getCustomerDebtsService,
        private StoreDebtService $storeDebtService,
        private PayInstallmentService $payInstallmentService,
    ) {}

    public function index(Customer $customer)
    {
        return response()->json(
            $this->getCustomerDebtsService->handle($customer)
        );
    }

    public function store(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'principal' => ['required', 'numeric', 'min:1'],
            'interest' => ['nullable', 'numeric', 'min:0'],
            'total_installments' => ['required', 'integer', 'min:1'],
            'issue_date' => ['required', 'date'],
        ]);

        $this->storeDebtService->handle($customer, $validated);

        return back()->with('success', 'Hutang berhasil ditambahkan.');
    }

    public function payInstallment(Request $request, Installment $installment)
    {
        if ($installment->status === 'Lunas') {
            return back()->with('error', 'Cicilan sudah lunas.');
        }

        $validated = $request->validate([
            'amount_paid' => ['required', 'integer', 'min:1'],
            'payment_method' => ['required', 'in:cash,transfer'],
            'reference' => ['nullable', 'string', 'max:255'],
        ]);

        $remaining = (float) $installment->total_bill - (float) $installment->paid_amount;

        if ($validated['amount_paid'] > $remaining) {
            return back()->withErrors(['amount_paid' => 'Jumlah bayar melebihi sisa tagihan cicilan.']);
        }

        $result = $this->payInstallmentService->handle(
            $installment,
            $validated['amount_paid'],
            $validated['payment_method'],
            $validated['reference'] ?? null,
        );

        return back()->with([
            'success' => 'Pembayaran cicilan berhasil dicatat.',
            'installment' => $result['installment'],
            'debt' => $result['debt'],
        ]);
    }
}

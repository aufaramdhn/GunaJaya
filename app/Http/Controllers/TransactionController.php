<?php

namespace App\Http\Controllers;

use App\Http\Services\Dashboard\PeriodResolver;
use App\Http\Services\Transaction\GetTransactionLogService;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function __construct(
        private GetTransactionLogService $getTransactionLogService,
    ) {}

    public function index(Request $request)
    {
        $user = $request->user();

        $allowedPeriods = ['today', 'yesterday', '7days', '30days', '90days', 'this_month', 'last_month', 'custom'];
        $period    = \in_array($request->query('period'), $allowedPeriods) ? $request->query('period') : 'today';
        $startDate = $request->query('start_date');
        $endDate   = $request->query('end_date');
        $method    = \in_array($request->query('method'), ['cash', 'transfer', 'kasbon']) ? $request->query('method') : null;
        $cashier   = $request->query('cashier') ? (int) $request->query('cashier') : null;
        $search    = $request->query('search');
        $sort      = $request->query('sort', 'created_at');
        $order     = $request->query('order', 'desc');
        $perPage   = max(1, (int) $request->query('per_page', 10));

        [$start, $end] = PeriodResolver::resolve($period, $startDate, $endDate);

        $result = $this->getTransactionLogService->handle([
            'start'    => $start,
            'end'      => $end,
            'method'   => $method,
            'cashier'  => $cashier,
            'search'   => $search,
            'sort'     => $sort,
            'order'    => $order,
            'per_page' => $perPage,
        ], $user);

        $cashiers = User::orderBy('name')->get(['id', 'name']);

        return Inertia::render('Dashboard/Transaction/Transaction', [
            'transactions'      => $result['transactions'],
            'transaction_stats' => $result['transaction_stats'],
            'cashiers'          => $cashiers,
            'filters'           => [
                'period'     => $period,
                'start_date' => $startDate,
                'end_date'   => $endDate,
                'method'     => $method,
                'cashier'    => $cashier,
                'search'     => $search,
                'sort'       => $sort,
                'order'      => $order,
                'per_page'   => $perPage,
            ],
        ]);
    }
}

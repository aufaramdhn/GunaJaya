<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Services\Dashboard\GetTotalRevenueService;
use App\Http\Services\Dashboard\GetTotalTransactionService;
use App\Http\Services\Product\GetUnavailableProductService;
use App\Http\Services\Dashboard\GetNetProfitService;
use App\Http\Services\Dashboard\GetRevenueChartService;
use App\Http\Services\Dashboard\GetTransactionChartService;
use App\Http\Services\Dashboard\GetComparisonChartService;
use App\Http\Services\Dashboard\GetTrendService;
use App\Http\Services\Dashboard\GetActiveDebtService;
use App\Http\Services\Dashboard\GetTopProductsService;
use App\Http\Services\Dashboard\GetRecentTransactionsService;
use App\Http\Services\Dashboard\GetPaymentMethodsService;
use App\Http\Services\Dashboard\PeriodResolver;

class DashboardController extends Controller
{
    public function __construct(
        protected GetTotalRevenueService $getTotalRevenueService,
        protected GetTotalTransactionService $getTotalTransactionService,
        protected GetUnavailableProductService $getUnavailableProductService,
        protected GetNetProfitService $getNetProfitService,
        protected GetRevenueChartService $getRevenueChartService,
        protected GetTransactionChartService $getTransactionChartService,
        protected GetComparisonChartService $getComparisonChartService,
        protected GetTrendService $getTrendService,
        protected GetActiveDebtService $getActiveDebtService,
        protected GetTopProductsService $getTopProductsService,
        protected GetRecentTransactionsService $getRecentTransactionsService,
        protected GetPaymentMethodsService $getPaymentMethodsService,
    ) {}

    public function index(Request $request)
    {
        $user    = $request->user();
        $isAdmin = $user->role === 'admin';

        $validPeriods = ['today', 'yesterday', '7days', '30days', '90days', 'this_month', 'last_month', 'custom'];
        $period       = \in_array($request->query('period'), $validPeriods) ? $request->query('period') : 'today';

        [$start, $end] = PeriodResolver::resolve($period, $request->query('start_date'), $request->query('end_date'));

        return Inertia::render('Dashboard/Home/Dashboard', [
            'stats' => [
                'total_pendapatan'      => $this->getTotalRevenueService->execute($start, $end),
                'jumlah_transaksi'      => $this->getTotalTransactionService->execute($start, $end),
                'barang_tidak_tersedia' => $this->getUnavailableProductService->execute(),
                'laba_bersih'           => $isAdmin ? $this->getNetProfitService->execute($start, $end) : null,
                'chart_pendapatan'      => $this->getRevenueChartService->execute($start, $end),
                'chart_transaksi'       => $this->getTransactionChartService->execute($start, $end),
                'chart_perbandingan'    => $isAdmin ? $this->getComparisonChartService->execute($start, $end) : null,
                'trend'                 => $this->getTrendService->execute($period, $request->query('start_date'), $request->query('end_date')),
                'hutang_aktif'          => $this->getActiveDebtService->execute($start, $end),
                'produk_terlaris'       => $this->getTopProductsService->execute(),
                'transaksi_terbaru'     => $this->getRecentTransactionsService->execute($start, $end),
                'metode_pembayaran'     => $this->getPaymentMethodsService->execute($start, $end),
            ],
            'filters' => ['period' => $period],
        ]);
    }
}

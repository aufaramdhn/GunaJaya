<?php

namespace App\Http\Services\Dashboard;

use Illuminate\Support\Facades\DB;

class GetTrendService
{
    public function execute(string $period, ?string $startDate = null, ?string $endDate = null): array
    {
        [$curStart, $curEnd]   = PeriodResolver::resolve($period, $startDate, $endDate);
        [$prevStart, $prevEnd] = PeriodResolver::prevRange($period, $startDate, $endDate);

        $curRevenue  = DB::table('transactions')->whereBetween('created_at', [$curStart, $curEnd])->sum('total');
        $prevRevenue = DB::table('transactions')->whereBetween('created_at', [$prevStart, $prevEnd])->sum('total');

        $curCount  = DB::table('transactions')->whereBetween('created_at', [$curStart, $curEnd])->count();
        $prevCount = DB::table('transactions')->whereBetween('created_at', [$prevStart, $prevEnd])->count();

        $pendapatanPct = $prevRevenue > 0
            ? (int) round((($curRevenue - $prevRevenue) / $prevRevenue) * 100)
            : null;

        return [
            'pendapatan_pct' => $pendapatanPct,
            'transaksi_diff' => $curCount - $prevCount,
        ];
    }
}

<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class GetComparisonChartService
{
    public function execute(Carbon $start, Carbon $end): Collection
    {
        $days = $this->buildDateRange($start, $end);

        $data = DB::table('transactions')
            ->selectRaw('DATE(created_at) as date, SUM(total) as pendapatan, SUM(profit) as laba_bersih')
            ->whereBetween('created_at', [$start, $end])
            ->groupByRaw('DATE(created_at)')
            ->get()
            ->keyBy('date');

        return $days->map(fn ($date) => [
            'date'        => $date,
            'pendapatan'  => (int) ($data[$date]->pendapatan ?? 0),
            'laba_bersih' => (int) ($data[$date]->laba_bersih ?? 0),
        ]);
    }

    private function buildDateRange(Carbon $start, Carbon $end): Collection
    {
        $days    = collect();
        $current = $start->copy()->startOfDay();

        while ($current->lte($end)) {
            $days->push($current->toDateString());
            $current->addDay();
        }

        return $days;
    }
}

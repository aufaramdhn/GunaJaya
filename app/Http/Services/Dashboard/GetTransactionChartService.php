<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class GetTransactionChartService
{
    public function execute(Carbon $start, Carbon $end): Collection
    {
        $days = $this->buildDateRange($start, $end);

        $data = DB::table('transactions')
            ->selectRaw('DATE(created_at) as date, COUNT(*) as total')
            ->whereBetween('created_at', [$start, $end])
            ->groupByRaw('DATE(created_at)')
            ->pluck('total', 'date');

        return $days->map(fn ($date) => [
            'date'  => $date,
            'total' => (int) ($data[$date] ?? 0),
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

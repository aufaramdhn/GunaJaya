<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class GetTotalRevenueService
{
    public function execute(Carbon $start, Carbon $end): int|float
    {
        return DB::table('transactions')
            ->whereBetween('created_at', [$start, $end])
            ->sum('total');
    }
}

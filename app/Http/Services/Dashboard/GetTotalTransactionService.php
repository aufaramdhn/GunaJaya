<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class GetTotalTransactionService
{
    public function execute(Carbon $start, Carbon $end): int
    {
        return DB::table('transactions')
            ->whereBetween('created_at', [$start, $end])
            ->count();
    }
}

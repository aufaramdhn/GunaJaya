<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class GetPaymentMethodsService
{
    public function execute(Carbon $start, Carbon $end): array
    {
        $counts = DB::table('transactions')
            ->whereBetween('created_at', [$start, $end])
            ->selectRaw('payment_method, COUNT(*) as c')
            ->groupBy('payment_method')
            ->pluck('c', 'payment_method');

        return [
            'cash'     => (int) ($counts['cash'] ?? 0),
            'transfer' => (int) ($counts['transfer'] ?? 0),
            'kasbon'   => (int) ($counts['kasbon'] ?? 0),
        ];
    }
}

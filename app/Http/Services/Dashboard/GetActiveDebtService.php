<?php

namespace App\Http\Services\Dashboard;

use App\Models\Debt;
use App\Models\Installment;
use Carbon\Carbon;

class GetActiveDebtService
{
    public function execute(Carbon $start, Carbon $end): array
    {
        $startDate = $start->clone()->setTimezone('Asia/Jakarta')->toDateString();
        $endDate   = $end->clone()->setTimezone('Asia/Jakarta')->toDateString();

        $totalAmount = Debt::where('status', 'Berjalan')
            ->where('issue_date', '>=', $startDate)
            ->where('issue_date', '<=', $endDate)
            ->selectRaw('COALESCE(SUM(total_amount - paid_amount), 0) as total_sisa')
            ->value('total_sisa');

        $customerCount = Debt::where('status', 'Berjalan')
            ->where('issue_date', '>=', $startDate)
            ->where('issue_date', '<=', $endDate)
            ->distinct('customer_id')
            ->count('customer_id');

        $dueSoonCount = Installment::whereHas('debt', fn ($q) => $q->where('status', 'Berjalan'))
            ->where('status', '!=', 'Lunas')
            ->whereDate('due_date', '<=', Carbon::now('Asia/Jakarta')->addDays(7))
            ->count();

        return [
            'total_amount'   => (float) $totalAmount,
            'customer_count' => $customerCount,
            'due_soon_count' => $dueSoonCount,
        ];
    }
}

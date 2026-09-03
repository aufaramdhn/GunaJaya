<?php

namespace App\Http\Services\Dashboard;

use Carbon\Carbon;

class PeriodResolver
{
    /**
     * Timezone used to determine calendar day boundaries for the business.
     * `created_at` timestamps are stored in UTC (app.timezone), so every
     * boundary computed here in this timezone must be converted back to
     * UTC before being used in a query.
     */
    private const BUSINESS_TIMEZONE = 'Asia/Jakarta';

    public static function resolve(string $period, ?string $startDate = null, ?string $endDate = null): array
    {
        return match ($period) {
            'today'      => [self::todayStart(), self::todayEnd()],
            'yesterday'  => [self::todayStart()->subDay(), self::todayEnd()->subDay()],
            '7days'      => [self::todayStart()->subDays(6), self::todayEnd()],
            '30days'     => [self::todayStart()->subDays(29), self::todayEnd()],
            '90days'     => [self::todayStart()->subDays(89), self::todayEnd()],
            'this_month' => [self::now()->startOfMonth()->startOfDay()->utc(), self::now()->endOfMonth()->endOfDay()->utc()],
            'last_month' => [
                self::now()->subMonthNoOverflow()->startOfMonth()->startOfDay()->utc(),
                self::now()->subMonthNoOverflow()->endOfMonth()->endOfDay()->utc(),
            ],
            'custom' => [
                Carbon::parse($startDate, self::BUSINESS_TIMEZONE)->startOfDay()->utc(),
                Carbon::parse($endDate, self::BUSINESS_TIMEZONE)->endOfDay()->utc(),
            ],
            default => [self::todayStart(), self::todayEnd()],
        };
    }

    public static function prevRange(string $period, ?string $startDate = null, ?string $endDate = null): array
    {
        return match ($period) {
            'today'      => [self::todayStart()->subDay(), self::todayEnd()->subDay()],
            'yesterday'  => [self::todayStart()->subDays(2), self::todayEnd()->subDays(2)],
            '7days'      => [self::todayStart()->subDays(13), self::todayEnd()->subDays(7)],
            '30days'     => [self::todayStart()->subDays(59), self::todayEnd()->subDays(30)],
            '90days'     => [self::todayStart()->subDays(179), self::todayEnd()->subDays(90)],
            'this_month' => [
                self::now()->subMonthNoOverflow()->startOfMonth()->startOfDay()->utc(),
                self::now()->subMonthNoOverflow()->endOfMonth()->endOfDay()->utc(),
            ],
            'last_month' => [
                self::now()->subMonths(2)->startOfMonth()->startOfDay()->utc(),
                self::now()->subMonths(2)->endOfMonth()->endOfDay()->utc(),
            ],
            'custom'  => self::customPrevRange($startDate, $endDate),
            default   => [self::todayStart()->subDay(), self::todayEnd()->subDay()],
        };
    }

    private static function now(): Carbon
    {
        return Carbon::now(self::BUSINESS_TIMEZONE);
    }

    private static function todayStart(): Carbon
    {
        return self::now()->startOfDay()->utc();
    }

    private static function todayEnd(): Carbon
    {
        return self::now()->endOfDay()->utc();
    }

    private static function customPrevRange(?string $startDate, ?string $endDate): array
    {
        $start    = Carbon::parse($startDate, self::BUSINESS_TIMEZONE)->startOfDay();
        $end      = Carbon::parse($endDate, self::BUSINESS_TIMEZONE)->endOfDay();
        $duration = $start->diffInDays($end) + 1;

        return [
            $start->copy()->subDays($duration)->startOfDay()->utc(),
            $start->copy()->subDay()->endOfDay()->utc(),
        ];
    }
}

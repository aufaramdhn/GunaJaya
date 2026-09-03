<?php

namespace App\Http\Services\Debt;

use App\Models\Installment;
use Illuminate\Support\Facades\DB;

class PayInstallmentService
{
    public function handle(Installment $installment, int $amountPaid, string $paymentMethod, ?string $reference = null): array
    {
        return DB::transaction(function () use ($installment, $amountPaid, $paymentMethod, $reference) {
            $installment->payments()->create([
                'amount' => $amountPaid,
                'payment_method' => $paymentMethod,
                'reference' => $reference,
            ]);

            $newPaidAmount = (float) $installment->paid_amount + $amountPaid;
            $isFullyPaid = $newPaidAmount >= (float) $installment->total_bill;

            $installment->update([
                'paid_amount' => $newPaidAmount,
                'status' => $isFullyPaid ? 'Lunas' : 'Belum Lunas',
                'paid_date' => $isFullyPaid ? now()->toDateString() : $installment->paid_date,
            ]);

            $debt = $installment->debt;

            $debtPaidAmount = $debt->installments()->sum('paid_amount');

            $allPaid = $debt->installments()
                ->where('status', 'Belum Lunas')
                ->doesntExist();

            $debt->update([
                'paid_amount' => $debtPaidAmount,
                'status' => $allPaid ? 'Lunas' : 'Berjalan',
            ]);

            return [
                'installment' => $installment->fresh()->load('payments'),
                'debt' => $debt->fresh()->load('installments.payments'),
            ];
        });
    }
}

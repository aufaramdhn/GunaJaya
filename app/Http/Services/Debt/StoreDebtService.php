<?php

namespace App\Http\Services\Debt;

use App\Models\Customer;
use App\Models\Debt;
use Illuminate\Support\Facades\DB;

class StoreDebtService
{
    public function handle(Customer $customer, array $data): Debt
    {
        return DB::transaction(function () use ($customer, $data) {
            $principal = $data['principal'];
            $interest = $data['interest'] ?? 0;
            $totalInstallments = $data['total_installments'];
            $issueDate = $data['issue_date'];

            $debt = $customer->debts()->create([
                'title' => $data['title'],
                'principal' => $principal,
                'interest' => $interest,
                'total_amount' => $principal + $interest,
                'paid_amount' => 0,
                'total_installments' => $totalInstallments,
                'status' => 'Berjalan',
                'issue_date' => $issueDate,
            ]);

            $principalPerInstallment = floor($principal / $totalInstallments);
            $interestPerInstallment = floor($interest / $totalInstallments);
            $principalRemainder = $principal - ($principalPerInstallment * $totalInstallments);
            $interestRemainder = $interest - ($interestPerInstallment * $totalInstallments);

            for ($i = 1; $i <= $totalInstallments; $i++) {
                $instPrincipal = $principalPerInstallment + ($i === $totalInstallments ? $principalRemainder : 0);
                $instInterest = $interestPerInstallment + ($i === $totalInstallments ? $interestRemainder : 0);

                $debt->installments()->create([
                    'order' => $i,
                    'due_date' => date('Y-m-d', strtotime("+{$i} months", strtotime($issueDate))),
                    'total_bill' => $instPrincipal + $instInterest,
                    'principal' => $instPrincipal,
                    'interest' => $instInterest,
                    'status' => 'Belum Lunas',
                ]);
            }

            return $debt->load('installments');
        });
    }
}

<?php

namespace App\Http\Services\Pos;

use App\Models\Debt;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;

class CreateTransactionService
{
    public function execute(array $data, int $userId): Transaction
    {
        return DB::transaction(function () use ($data, $userId) {
            $total  = 0;
            $profit = 0;

            foreach ($data['items'] as $item) {
                $buyPrice  = $item['buy_price'] ?? 0;
                $subtotal  = $item['sell_price'] * $item['qty'];
                $total    += $subtotal;
                $profit   += ($item['sell_price'] - $buyPrice) * $item['qty'];
            }

            $amountPaid = (int) ($data['amount_paid'] ?? 0);

            if ($data['payment_method'] === 'transfer') {
                $amountPaid = max($amountPaid, $total);
            }

            $changeAmount = $data['payment_method'] === 'cash' ? max(0, $amountPaid - $total) : 0;

            if ($data['payment_method'] === 'kasbon') {
                $amountPaid   = min($amountPaid, $total); 
                $changeAmount = 0;
            }

            $transaction = Transaction::create([
                'user_id'            => $userId,
                'customer_id'        => $data['customer_id'] ?? null,
                'payment_method'     => $data['payment_method'],
                'total'              => $total,
                'profit'             => $profit,
                'paid_amount'        => $amountPaid,
                'change_amount'      => $changeAmount,
                'transfer_reference' => $data['transfer_reference'] ?? null,
            ]);

            $requestedIds    = collect($data['items'])->pluck('id')->filter()->unique()->values()->all();
            $validProductIds = Product::whereIn('id', $requestedIds)->pluck('id')->flip()->all();

            foreach ($data['items'] as $item) {
                $productId = isset($item['id']) && isset($validProductIds[$item['id']]) ? $item['id'] : null;
                $transaction->items()->create([
                    'product_id'   => $productId,
                    'product_name' => $item['name'],
                    'sell_price'   => $item['sell_price'],
                    'buy_price'    => $item['buy_price'] ?? 0,
                    'quantity'     => $item['qty'],
                    'subtotal'     => $item['sell_price'] * $item['qty'],
                ]);
            }

            if ($data['payment_method'] === 'kasbon' && $data['customer_id']) {
                $itemNames = collect($data['items'])->pluck('name')->take(3)->join(', ');
                $suffix = count($data['items']) > 3 ? ', ...' : '';

                $dpAmount = $amountPaid;
                $dpMethod = $data['dp_payment_method'] ?? 'cash';
                $isFullyPaid = $dpAmount >= $total;

                $debt = Debt::create([
                    'customer_id'        => $data['customer_id'],
                    'transaction_id'     => $transaction->id,
                    'title'              => "Kasbon - {$itemNames}{$suffix}",
                    'principal'          => $total,
                    'interest'           => 0,
                    'total_amount'       => $total,
                    'paid_amount'        => $dpAmount,
                    'total_installments' => 1,
                    'status'             => $isFullyPaid ? 'Lunas' : 'Berjalan',
                    'issue_date'         => now()->toDateString(),
                ]);

                $installment = $debt->installments()->create([
                    'order'       => 1,
                    'due_date'    => now()->addMonth()->toDateString(),
                    'total_bill'  => $total,
                    'principal'   => $total,
                    'interest'    => 0,
                    'paid_amount' => $dpAmount,
                    'status'      => $isFullyPaid ? 'Lunas' : 'Belum Lunas',
                    'paid_date'   => $isFullyPaid ? now()->toDateString() : null,
                ]);

                if ($dpAmount > 0) {
                    $installment->payments()->create([
                        'amount'         => $dpAmount,
                        'payment_method' => $dpMethod,
                        'reference'      => null,
                    ]);
                }
            }

            return $transaction->load('items');
        });
    }
}
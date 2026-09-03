<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Installment extends Model
{
    protected $fillable = [
        'debt_id',
        'order',
        'due_date',
        'total_bill',
        'principal',
        'interest',
        'paid_amount',
        'status',
        'paid_date',
    ];

    protected function casts(): array
    {
        return [
            'total_bill' => 'decimal:2',
            'principal' => 'decimal:2',
            'interest' => 'decimal:2',
            'paid_amount' => 'decimal:2',
            'due_date' => 'date',
            'paid_date' => 'date',
        ];
    }

    public function debt()
    {
        return $this->belongsTo(Debt::class);
    }

    public function payments()
    {
        return $this->hasMany(InstallmentPayment::class);
    }

    public function getRemainingAttribute(): float
    {
        return max(0, (float) $this->total_bill - (float) $this->paid_amount);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TransactionItems extends Model
{
    protected $fillable = [
        'transaction_id',
        'product_id',
        'product_name',
        'sell_price',
        'buy_price',
        'quantity',
        'subtotal',
    ];

    protected $casts = [
        'sell_price' => 'integer',
        'buy_price'  => 'integer',
        'quantity'   => 'integer',
        'subtotal'   => 'integer',
    ];

    public function transaction(): BelongsTo
    {
        return $this->belongsTo(Transaction::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
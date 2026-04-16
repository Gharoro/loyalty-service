<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CashbackTransaction extends Model
{
    protected $fillable = [
        'user_id',
        'amount',
        'status',
        'reference',
    ];

    public function user(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class);
    }

}

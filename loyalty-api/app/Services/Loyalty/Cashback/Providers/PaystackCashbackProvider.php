<?php

namespace App\Services\Loyalty\Cashback\Providers;

use App\Services\Loyalty\Cashback\Contracts\CashbackProviderInterface;
use Illuminate\Support\Facades\Log;

class PaystackCashbackProvider implements CashbackProviderInterface
{
    public function transfer(float $amount, int $userId): bool
    {
        // Mock success/failure to simulate real Paystack transfer scenarios
        $success = (bool) rand(0, 1);

        Log::info('Paystack cashback transfer attempted', [
            'user_id' => $userId,
            'amount' => $amount,
            'status' => $success ? 'success' : 'failed',
        ]);

        return $success;
    }
}
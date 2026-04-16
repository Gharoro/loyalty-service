<?php

return [
    'provider' => env('CASHBACK_PROVIDER', 'paystack'),

    'providers' => [
        'paystack' => \App\Services\Loyalty\Cashback\Providers\PaystackCashbackProvider::class,
    ],
];
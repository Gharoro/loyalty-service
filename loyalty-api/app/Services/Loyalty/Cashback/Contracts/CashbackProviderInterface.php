<?php

namespace App\Services\Loyalty\Cashback\Contracts;

interface CashbackProviderInterface
{
    public function transfer(float $amount, int $userId): bool;
}
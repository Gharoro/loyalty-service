<?php

namespace App\Services\Loyalty\Cashback;

use App\Enums\AchievementKey;
use App\Enums\CashbackStatus;
use App\Models\CashbackTransaction;
use App\Models\User;
use App\Services\Loyalty\AchievementService;
use Illuminate\Support\Facades\Log;

class CashbackService
{
    private const MINIMUM_AMOUNT = 1000;
    private const CASHBACK_PERCENT = 0.05; // 5% cashback on purchases >= 1000

    public function __construct(
        private readonly CashbackProviderFactory $factory,
        private readonly AchievementService $achievementService,
    ) {
    }

    public function process(User $user, float $amount, string $purchaseReference): void
    {
        if (!$this->isEligible($amount)) {
            Log::info('User not eligible for cashback', [
                'user_id' => $user->id,
                'amount' => $amount,
            ]);
            return;
        }

        if (!$this->isUnique($purchaseReference)) {
            Log::warning('Duplicate cashback attempt blocked', [
                'user_id' => $user->id,
                'reference' => $purchaseReference,
            ]);
            return;
        }

        $cashbackAmount = $this->calculate($amount);
        $provider = $this->factory->make(config('cashback.provider'));
        $success = $provider->transfer($cashbackAmount, $user->id);

        CashbackTransaction::create([
            'user_id' => $user->id,
            'amount' => $cashbackAmount,
            'status' => $success ? CashbackStatus::SUCCESS->value : CashbackStatus::FAILED->value,
            'reference' => $purchaseReference,
        ]);

        $totalBalance = CashbackTransaction::where('user_id', $user->id)
            ->where('status', CashbackStatus::SUCCESS->value)
            ->sum('amount');

        broadcast(new \App\Events\CashbackEarned(
            $user->id,
            $cashbackAmount,
            (float) $totalBalance,
            $success ? CashbackStatus::SUCCESS->value : CashbackStatus::FAILED->value,
            $purchaseReference
        ));

        if ($success) {
            $this->achievementService->unlock($user, AchievementKey::CASHBACK_RECEIVED);
        }
    }

    private function isEligible(float $amount): bool
    {
        return $amount >= self::MINIMUM_AMOUNT;
    }

    private function isUnique(string $reference): bool
    {
        return !CashbackTransaction::where('reference', $reference)->exists();
    }

    private function calculate(float $amount): float
    {
        return round($amount * self::CASHBACK_PERCENT, 2);
    }
}
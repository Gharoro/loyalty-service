<?php

namespace App\Services\Loyalty;

use App\Enums\AchievementKey;
use App\Events\AchievementUnlocked;
use App\Models\Achievement;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class AchievementService
{
    public function check(User $user, float $amount, int $totalPurchaseCount, float $totalSpend): void
    {
        $this->checkFirstPurchase($user, $totalPurchaseCount);
        $this->checkBigSpender($user, $amount);
        $this->checkLoyalCustomer($user, $totalPurchaseCount);
        $this->checkTenPurchases($user, $totalPurchaseCount);
        $this->checkTwentyPurchases($user, $totalPurchaseCount);
        $this->checkSpender5000($user, $totalSpend);
        $this->checkSpender10000($user, $totalSpend);
    }

    private function checkFirstPurchase(User $user, int $totalPurchaseCount): void
    {
        if ($totalPurchaseCount === 1) {
            $this->unlock($user, AchievementKey::FIRST_PURCHASE);
        }
    }

    private function checkBigSpender(User $user, float $amount): void
    {
        if ($amount >= 100000) {
            $this->unlock($user, AchievementKey::BIG_SPENDER);
        }
    }

    private function checkLoyalCustomer(User $user, int $totalPurchaseCount): void
    {
        if ($totalPurchaseCount === 5) {
            $this->unlock($user, AchievementKey::LOYAL_CUSTOMER);
        }
    }

    private function checkTenPurchases(User $user, int $totalPurchaseCount): void
    {
        if ($totalPurchaseCount === 10) {
            $this->unlock($user, AchievementKey::TEN_PURCHASES);
        }
    }

    private function checkTwentyPurchases(User $user, int $totalPurchaseCount): void
    {
        if ($totalPurchaseCount === 20) {
            $this->unlock($user, AchievementKey::TWENTY_PURCHASES);
        }
    }

    private function checkSpender5000(User $user, float $totalSpend): void
    {
        if ($totalSpend >= 5000) {
            $this->unlock($user, AchievementKey::SPENDER_5000);
        }
    }

    private function checkSpender10000(User $user, float $totalSpend): void
    {
        if ($totalSpend >= 10000) {
            $this->unlock($user, AchievementKey::SPENDER_10000);
        }
    }

    public function unlock(User $user, AchievementKey $key): void
    {
        $achievement = Achievement::where('key', $key->value)->firstOrFail();

        $alreadyUnlocked = $user->achievements()
            ->where('achievement_id', $achievement->id)
            ->exists();

        if ($alreadyUnlocked) {
            return;
        }

        $user->achievements()->attach($achievement->id, [
            'unlocked_at' => now(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $totalCount = $user->achievements()->count();

        Log::info('Achievement unlocked', [
            'user_id' => $user->id,
            'achievement' => $key->value,
        ]);

        broadcast(new AchievementUnlocked($user->id, $achievement, $totalCount));
    }
}
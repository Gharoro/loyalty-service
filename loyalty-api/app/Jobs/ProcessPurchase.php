<?php

namespace App\Jobs;

use App\Models\User;
use App\Services\Loyalty\AchievementService;
use App\Services\Loyalty\AwardPointsService;
use App\Services\Loyalty\BadgeService;
use App\Services\Loyalty\Cashback\CashbackService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class ProcessPurchase implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public readonly string $userId,
        public readonly float $amount,
        public readonly int $totalPurchaseCount,
        public readonly string $purchaseReference,
        public readonly float $totalSpend
    ) {
    }

    public function handle(
        AwardPointsService $awardPoints,
        AchievementService $achievements,
        BadgeService $badges,
        CashbackService $cashback,
    ): void {
        \Log::info('==== Purchase event received ==== ', [
            'userId' => $this->userId,
            'amount' => $this->amount,
            'total_purchase_count' => $this->totalPurchaseCount,
            'purchase_reference' => $this->purchaseReference,
            'total_spend' => $this->totalSpend,
        ]);

        $cacheKey = 'processed_purchase_' . $this->purchaseReference;

        if (!\Illuminate\Support\Facades\Cache::add($cacheKey, true, now()->addDays(7))) {
            \Log::info("Purchase reference {$this->purchaseReference} was already processed. Skipping duplicate execution.");
            return;
        }

        $user = User::findOrFail($this->userId);

        $awardPoints->handle($user);

        $achievements->check(
            $user,
            $this->amount,
            $this->totalPurchaseCount,
            $this->totalSpend,
        );

        $badges->check($user);

        $cashback->process($user, $this->amount, $this->purchaseReference);
    }
}

<?php

namespace App\Services\Loyalty;

use App\Enums\BadgeLevel;
use App\Events\BadgeUnlocked;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class BadgeService
{
    public function check(User $user): void
    {
        $points = $user->fresh()->points;
        $newBadge = $this->resolve($points);

        if ($user->badge === $newBadge) {
            return;
        }

        $user->update(['badge' => $newBadge]);

        Log::info('User Badge upgraded', [
            'user_id' => $user->id,
            'badge' => $newBadge->value,
        ]);

        broadcast(new BadgeUnlocked($user->id, $newBadge));
    }

    private function resolve(int $points): BadgeLevel
    {
        return match (true) {
            $points >= 2000 => BadgeLevel::DIAMOND,
            $points >= 1000 => BadgeLevel::GOLD,
            $points >= 500 => BadgeLevel::SILVER,
            default => BadgeLevel::BRONZE,
        };
    }
}
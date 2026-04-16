<?php

namespace App\Services\Loyalty;

use App\Models\User;
use Illuminate\Support\Facades\Log;

class AwardPointsService
{
    public const int POINTS_TO_AWARD = 10;
    public function handle(User $user): void
    {
        $user->increment('points', self::POINTS_TO_AWARD);
        $freshUser = $user->fresh();

        Log::info('Points awarded', [
            'user_id' => $user->id,
            'points' => self::POINTS_TO_AWARD,
            'balance' => $freshUser->points,
        ]);

        broadcast(new \App\Events\PointsUpdated($user->id, $freshUser->points));
    }
}
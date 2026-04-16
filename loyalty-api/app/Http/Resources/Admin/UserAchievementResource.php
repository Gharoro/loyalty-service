<?php

namespace App\Http\Resources\Admin;

use App\Enums\CashbackStatus;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserAchievementResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'points' => $this->points,
            'badge' => $this->badge,
            'total_achievements' => $this->achievements_count,
            'cashback_balance' => $this->cashbackTransactions
                ->where('status', CashbackStatus::SUCCESS->value)
                ->sum('amount'),
            'achievements' => $this->achievements->map(fn($achievement) => [
                'key' => $achievement->key,
                'name' => $achievement->name,
                'description' => $achievement->description,
                'unlocked_at' => $achievement->pivot->unlocked_at,
            ]),
        ];
    }
}
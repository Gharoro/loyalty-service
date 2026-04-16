<?php

namespace App\Services\Admin;

use App\Enums\CashbackStatus;
use App\Models\CashbackTransaction;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AdminAchievementService
{
    public function getAllUsersWithAchievements(int $perPage): LengthAwarePaginator
    {
        return User::query()
            ->with([
                'achievements' => fn($q) => $q->orderBy('unlocked_at', 'desc'),
                'cashbackTransactions',
            ])
            ->withCount('achievements')
            ->paginate($perPage);
    }

    public function getSummary(): array
    {
        return [
            'total_customers' => User::count(),
            'total_points_awarded' => User::sum('points'),
            'total_cashback_awarded' => CashbackTransaction::where('status', CashbackStatus::SUCCESS->value)->sum('amount'),
        ];
    }
}
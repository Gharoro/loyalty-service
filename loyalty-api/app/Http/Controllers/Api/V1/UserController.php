<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function achievements(User $user, Request $request): JsonResponse
    {
        // 1. Get total achievement count
        $totalAchievements = $user->achievements()->count();

        // 2. Calculate cashback balance (sum of successful transactions)
        $cashbackBalance = \App\Models\CashbackTransaction::where('user_id', $user->id)
            ->where('status', \App\Enums\CashbackStatus::SUCCESS->value)
            ->sum('amount');

        $achievements = $user->achievements()
            ->latest('unlocked_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json([
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'points' => $user->points,
                    'badge' => $user->badge->value, // e.g., "silver"
                    'cashback_balance' => (float) $cashbackBalance,
                    'total_achievements' => $totalAchievements,
                ],
                'achievements' => [
                    'data' => collect($achievements->items())->map(fn ($achievement) => [
                        'key' => $achievement->key,
                        'name' => $achievement->name,
                        'description' => $achievement->description,
                        'unlocked_at' => $achievement->pivot->unlocked_at,
                    ]),
                    'meta' => [
                        'current_page' => $achievements->currentPage(),
                        'per_page' => $achievements->perPage(),
                        'total' => $achievements->total(),
                        'last_page' => $achievements->lastPage(),
                    ],
                ],
            ],
        ]);
    }
}

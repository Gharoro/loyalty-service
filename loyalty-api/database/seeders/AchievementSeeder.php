<?php

namespace Database\Seeders;

use App\Enums\AchievementKey;
use App\Models\Achievement;
use Illuminate\Database\Seeder;

class AchievementSeeder extends Seeder
{
    public function run(): void
    {
        $achievements = [
            [
                'key' => AchievementKey::FIRST_PURCHASE->value,
                'name' => 'First Purchase',
                'description' => 'Completed your very first purchase',
            ],
            [
                'key' => AchievementKey::BIG_SPENDER->value,
                'name' => 'Odogwu Spender',
                'description' => 'Made a single purchase of N100,000 or more',
            ],
            [
                'key' => AchievementKey::LOYAL_CUSTOMER->value,
                'name' => 'Loyal Customer',
                'description' => 'Completed 5 purchases',
            ],
            [
                'key' => AchievementKey::SPENDER_5000->value,
                'name' => 'Small Chops',
                'description' => 'Accumulated N5,000 in total spending',
            ],
            [
                'key' => AchievementKey::SPENDER_10000->value,
                'name' => 'Big Spender',
                'description' => 'Accumulated N10,000 in total spending',
            ],
            [
                'key' => AchievementKey::TEN_PURCHASES->value,
                'name' => 'Dedicated Shopper',
                'description' => 'Completed 10 purchases',
            ],
            [
                'key' => AchievementKey::TWENTY_PURCHASES->value,
                'name' => 'Shopping Addict',
                'description' => 'Completed 20 purchases',
            ],
            [
                'key' => AchievementKey::CASHBACK_RECEIVED->value,
                'name' => 'Cashback Club',
                'description' => 'Received your first cashback reward',
            ],
            [
                'key' => AchievementKey::SILVER_BADGE->value,
                'name' => 'Silver Status',
                'description' => 'Reached Silver badge status',
            ],
            [
                'key' => AchievementKey::GOLD_BADGE->value,
                'name' => 'Gold Status',
                'description' => 'Reached Gold badge status',
            ],
            [
                'key' => AchievementKey::DIAMOND_BADGE->value,
                'name' => 'Diamond Status',
                'description' => 'Reached Diamond badge status',
            ],
        ];

        foreach ($achievements as $achievement) {
            Achievement::updateOrCreate(
                ['key' => $achievement['key']],
                $achievement
            );
        }
    }
}
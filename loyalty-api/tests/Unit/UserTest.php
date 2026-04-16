<?php

namespace Tests\Unit;

use App\Models\Achievement;
use App\Models\CashbackTransaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_has_achievements_relationship(): void
    {
        $user = User::factory()->create();
        $achievement = Achievement::create([
            'key' => \App\Enums\AchievementKey::FIRST_PURCHASE->value,
            'name' => 'Test Achievement',
            'description' => 'A test achievement',
        ]);

        $user->achievements()->attach($achievement->id, ['unlocked_at' => now()]);

        $this->assertCount(1, $user->achievements);
        $this->assertInstanceOf(Achievement::class, $user->achievements->first());
    }

    public function test_user_has_cashback_transactions_relationship(): void
    {
        $user = User::factory()->create();
        CashbackTransaction::create([
            'user_id' => $user->id,
            'amount' => 100.00,
            'status' => 'success',
            'reference' => 'TEST_UNIT_REF',
        ]);

        $this->assertCount(1, $user->cashbackTransactions);
        $this->assertInstanceOf(CashbackTransaction::class, $user->cashbackTransactions->first());
    }
}

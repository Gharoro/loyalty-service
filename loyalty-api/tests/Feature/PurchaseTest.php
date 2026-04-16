<?php

namespace Tests\Feature;

use App\Enums\AchievementKey;
use App\Enums\CashbackStatus;
use App\Models\Achievement;
use App\Models\CashbackTransaction;
use App\Models\User;
use App\Services\Loyalty\Cashback\Providers\PaystackCashbackProvider;
use Database\Seeders\AchievementSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Mockery\MockInterface;
use Tests\TestCase;

class PurchaseTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(AchievementSeeder::class);
    }

    public function test_purchase_event_results_in_points_and_achievements(): void
    {

        $this->mock(PaystackCashbackProvider::class, function (MockInterface $mock) {
            $mock->shouldReceive('transfer')->andReturn(true);
        });

        /** @var User $user */
        $user = User::factory()->create([
            'points' => 0,
        ]);

        $response = $this->withHeader('X-User-Id', (string) $user->id)
            ->postJson('/api/v1/purchase', [
                'amount' => 1000,
                'total_purchase_count' => 1,
                'purchase_reference' => 'TEST_REF_12345678', // min 12 chars
                'total_spend' => 1000,
            ]);

        $response->assertStatus(200);
        $response->assertJson(['success' => true]);

        $this->assertEquals(10, $user->fresh()->points);


        $this->assertTrue($user->fresh()->achievements()->where('key', AchievementKey::FIRST_PURCHASE->value)->exists());
        $this->assertTrue($user->fresh()->achievements()->where('key', AchievementKey::CASHBACK_RECEIVED->value)->exists());

        $this->assertDatabaseHas('cashback_transactions', [
            'user_id' => $user->id,
            'amount' => 50.00, // 5% of 1000
            'status' => CashbackStatus::SUCCESS->value,
            'reference' => 'TEST_REF_12345678',
        ]);
    }

    public function test_purchase_unlocks_big_spender_achievement(): void
    {
        /** @var User $user */
        $user = User::factory()->create();

        $this->withHeader('X-User-Id', (string) $user->id)
            ->postJson('/api/v1/purchase', [
                'amount' => 150000, // >= 100000 for big spender
                'total_purchase_count' => 2,
                'purchase_reference' => 'TEST_REF_BIG_SPENDER',
                'total_spend' => 151000,
            ]);

        $this->assertTrue($user->fresh()->achievements()->where('key', AchievementKey::BIG_SPENDER->value)->exists());
    }

    public function test_purchase_unlocks_multiple_achievements_simultaneously(): void
    {
        /** @var User $user */
        $user = User::factory()->create();

        $this->withHeader('X-User-Id', (string) $user->id)
            ->postJson('/api/v1/purchase', [
                'amount' => 150000,
                'total_purchase_count' => 10, // Exactly 10 for ten_purchases
                'purchase_reference' => 'TEST_REF_MULTI_UNLOCK',
                'total_spend' => 200000,
            ]);

        $unlockedKeys = $user->fresh()->achievements->pluck('key')->toArray();

        $this->assertContains(AchievementKey::TEN_PURCHASES->value, $unlockedKeys);
        $this->assertContains(AchievementKey::BIG_SPENDER->value, $unlockedKeys);
        $this->assertContains(AchievementKey::SPENDER_10000->value, $unlockedKeys);
    }
}

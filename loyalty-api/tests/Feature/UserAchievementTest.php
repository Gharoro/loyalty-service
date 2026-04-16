<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Achievement;
use App\Models\CashbackTransaction;
use App\Enums\CashbackStatus;
use Database\Seeders\AchievementSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserAchievementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(AchievementSeeder::class);
    }

    public function test_user_can_retrieve_their_own_achievements_and_summary(): void
    {
        /** @var User $user */
        $user = User::factory()->create([
            'points' => 750,
            'badge' => 'silver',
        ]);

        $achievement = Achievement::where('key', 'first_purchase')->first();
        $user->achievements()->attach($achievement->id, ['unlocked_at' => now()]);

        CashbackTransaction::create([
            'user_id' => $user->id,
            'amount' => 125.50,
            'status' => CashbackStatus::SUCCESS->value,
            'reference' => 'CUST_TEST_REF',
        ]);

        $response = $this->withHeader('X-User-Id', (string) $user->id)
            ->getJson("/api/v1/users/{$user->id}/achievements");

        $response->assertStatus(200)
            ->assertJsonPath('data.user.id', $user->id)
            ->assertJsonPath('data.user.points', 750)
            ->assertJsonPath('data.user.cashback_balance', 125.5)
            ->assertJsonPath('data.user.total_achievements', 1)
            ->assertJsonFragment([
                'key' => 'first_purchase',
            ]);
    }

    public function test_user_achievements_endpoint_requires_userid_header(): void
    {
        $user = User::factory()->create();

        $response = $this->getJson("/api/v1/users/{$user->id}/achievements");

        $response->assertStatus(401);
    }

    public function test_user_achievements_pagination(): void
    {
        /** @var User $user */
        $user = User::factory()->create();
        
        // Unlock all achievements for the user
        $achievements = Achievement::all();
        foreach ($achievements as $achievement) {
            $user->achievements()->attach($achievement->id, ['unlocked_at' => now()]);
        }

        $response = $this->withHeader('X-User-Id', (string) $user->id)
            ->getJson("/api/v1/users/{$user->id}/achievements?per_page=5");

        $response->assertStatus(200)
            ->assertJsonPath('data.achievements.meta.per_page', 5)
            ->assertJsonCount(5, 'data.achievements.data');
    }
}

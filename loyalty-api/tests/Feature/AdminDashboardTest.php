<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Achievement;
use App\Models\CashbackTransaction;
use App\Enums\CashbackStatus;
use Database\Seeders\AchievementSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(AchievementSeeder::class);
    }

    public function test_admin_can_access_dashboard_with_correct_role(): void
    {
        /** @var User $admin */
        $admin = User::factory()->create(['role' => 'admin']);

        $response = $this->withHeader('X-User-Id', (string) $admin->id)
            ->getJson('/api/v1/admin/users/achievements');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data',
                'meta',
                'summary' => [
                    'total_customers',
                    'total_points_awarded',
                    'total_cashback_awarded',
                ],
            ]);
    }

    public function test_customer_cannot_access_admin_dashboard(): void
    {
        /** @var User $customer */
        $customer = User::factory()->create(['role' => 'customer']);

        $response = $this->withHeader('X-User-Id', (string) $customer->id)
            ->getJson('/api/v1/admin/users/achievements');

        $response->assertStatus(403);
    }

    public function test_admin_dashboard_returns_correct_summary_and_user_data(): void
    {
        /** @var User $admin */
        $admin = User::factory()->create(['role' => 'admin', 'points' => 100]);
        
        /** @var User $customer */
        $customer = User::factory()->create(['role' => 'customer', 'points' => 500]);
        
        $achievement = Achievement::first();
        $customer->achievements()->attach($achievement->id, ['unlocked_at' => now()]);

        CashbackTransaction::create([
            'user_id' => $customer->id,
            'amount' => 250.00,
            'status' => CashbackStatus::SUCCESS->value,
            'reference' => 'ADMIN_TEST_REF',
        ]);

        $response = $this->withHeader('X-User-Id', (string) $admin->id)
            ->getJson('/api/v1/admin/users/achievements');

        $response->assertStatus(200)
            ->assertJsonPath('summary.total_customers', 2)
            ->assertJsonPath('summary.total_points_awarded', 600)
            ->assertJsonPath('summary.total_cashback_awarded', 250);

        // Verify customer data in list
        $response->assertJsonFragment([
            'email' => $customer->email,
            'points' => 500,
            'total_achievements' => 1,
            'cashback_balance' => 250,
        ]);
    }

    public function test_admin_dashboard_requires_userid_header(): void
    {
        $response = $this->getJson('/api/v1/admin/users/achievements');

        $response->assertStatus(401)
            ->assertJson(['message' => 'Missing X-User-Id header']);
    }
}

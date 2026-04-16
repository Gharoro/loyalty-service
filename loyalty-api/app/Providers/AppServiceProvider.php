<?php

namespace App\Providers;

use App\Services\Loyalty\Cashback\CashbackProviderFactory;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\User;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(CashbackProviderFactory::class, fn () => new CashbackProviderFactory(config('cashback.providers')));
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Auth::viaRequest('custom-header', function (Request $request) {
            $userId = $request->header('X-User-Id');
            if ($userId) {
                $user = new User();
                $user->id = $userId;
                return $user;
            }
            return null;
        });
    }
}

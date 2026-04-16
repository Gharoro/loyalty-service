<?php


namespace App\Services\Loyalty\Cashback;

use App\Services\Loyalty\Cashback\Contracts\CashbackProviderInterface;
use InvalidArgumentException;

class CashbackProviderFactory
{
    public function __construct(
        private readonly array $providers
    ) {
    }

    public function make(string $provider): CashbackProviderInterface
    {
        if (!array_key_exists($provider, $this->providers)) {
            throw new InvalidArgumentException("Unsupported cashback provider: [{$provider}]");
        }

        return app($this->providers[$provider]);
    }
}
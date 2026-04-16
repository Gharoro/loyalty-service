<?php

namespace App\Enums;


enum AchievementKey: string
{
    case FIRST_PURCHASE = 'first_purchase';
    case BIG_SPENDER = 'big_spender';
    case LOYAL_CUSTOMER = 'loyal_customer';
    case SPENDER_5000 = 'spender_5000';
    case SPENDER_10000 = 'spender_10000';
    case TEN_PURCHASES = 'ten_purchases';
    case TWENTY_PURCHASES = 'twenty_purchases';
    case HUNDRED_PURCHASES = 'hundred_purchases';
    case CASHBACK_RECEIVED = 'cashback_received';
    case SILVER_BADGE = 'silver_badge';
    case GOLD_BADGE = 'gold_badge';
    case DIAMOND_BADGE = 'diamond_badge';
}

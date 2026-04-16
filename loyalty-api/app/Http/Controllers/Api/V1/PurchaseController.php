<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Jobs\ProcessPurchase;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PurchaseController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'amount' => ['required', 'numeric', 'min:100'],
            'total_purchase_count' => ['required', 'integer', 'min:1'],
            'purchase_reference' => ['required', 'string', 'min:12'],
            'total_spend' => ['required', 'numeric', 'min:100'],
        ]);

        $userId = $request->header('X-User-Id');

        ProcessPurchase::dispatch(
            $userId,
            (float) $request->input('amount'),
            (int) $request->input('total_purchase_count'),
            $request->input('purchase_reference'),
            (float) $request->input('total_spend')
        );

        return response()->json([
            'success' => true,
            'message' => 'Purchase completed successfully.',
            'data' => null,
        ]);
    }
}

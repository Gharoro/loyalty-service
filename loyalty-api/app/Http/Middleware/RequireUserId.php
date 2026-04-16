<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RequireUserId
{
    public function handle(Request $request, Closure $next): Response
    {
        $userId = $request->header('X-User-Id');

        if (empty($userId)) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. userId is required in headers.',
                'data'    => null,
            ], 401);
        }

        return $next($request);
    }
}

<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $userId = $request->header('X-User-Id');

        if (!$userId) {
            return response()->json([
                'message' => 'Missing X-User-Id header',
            ], Response::HTTP_UNAUTHORIZED);
        }

        $user = User::find($userId);

        if (!$user) {
            return response()->json([
                'message' => 'User not found',
            ], Response::HTTP_UNAUTHORIZED);
        }

        if ($user->role !== $role) {
            return response()->json([
                'message' => 'Unauthorized. Admin access only.',
            ], Response::HTTP_FORBIDDEN);
        }

        return $next($request);
    }
}
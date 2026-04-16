<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\UserAchievementResource;
use App\Services\Admin\AdminAchievementService;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class AdminAchievementController extends Controller
{
    public function __construct(
        private readonly AdminAchievementService $service
    ) {
    }

    public function index(Request $request): AnonymousResourceCollection
    {
        $users = $this->service->getAllUsersWithAchievements(
            $request->integer('per_page', 15)
        );

        $summary = $this->service->getSummary();

        return UserAchievementResource::collection($users)
            ->additional(['summary' => $summary]);
    }
}
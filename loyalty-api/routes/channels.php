<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::routes(['middleware' => ['api']]);

Broadcast::channel('users.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
}, ['guards' => ['api']]);

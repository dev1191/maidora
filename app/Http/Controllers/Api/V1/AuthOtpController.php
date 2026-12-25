<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Identity\Actions\RequestOtpAction;
use App\Domain\Identity\Actions\VerifyOtpAction;
use App\Http\Requests\Api\V1\RequestOtpRequest;
use App\Http\Requests\Api\V1\VerifyOtpRequest;
use App\Http\Resources\Api\V1\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthOtpController extends ApiController
{
    public function requestOtp(RequestOtpRequest $request, RequestOtpAction $action): JsonResponse
    {
        $result = $action->execute(
            rawPhone: (string) $request->validated('phone'),
            purpose: $request->purpose(),
            ipAddress: $request->ip(),
        );

        return $this->success([
            'challenge_id' => $result['challenge']->id,
            'expires_at' => $result['challenge']->expires_at->toIso8601String(),
            'resend_after_seconds' => $result['resend_after_seconds'],
            'demo_otp' => $result['demo_otp'],
        ], status: 202);
    }

    public function verifyOtp(VerifyOtpRequest $request, VerifyOtpAction $action): JsonResponse
    {
        $result = $action->execute(
            rawPhone: (string) $request->validated('phone'),
            code: (string) $request->validated('code'),
            purpose: $request->purpose(),
            appType: $request->appType(),
            deviceName: (string) ($request->validated('device_name') ?? 'mobile-app'),
            email: (string) ($request->validated('email') ?? ''),
        );

        return $this->success([
            'token' => $result['token'],
            'token_type' => 'Bearer',
            'is_new_user' => $result['is_new_user'],
            'user' => UserResource::make($result['user']),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return $this->success(['logged_out' => true]);
    }
}

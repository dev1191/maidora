<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Actions\InitiateCallAction;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

#[Group('Customer - Payments')]
class BookingCallController extends ApiController
{
    public function call(Request $request, Booking $booking, InitiateCallAction $action): JsonResponse
    {
        /** @var User $caller */
        $caller = $request->user();

        $result = $action->execute($booking, $caller);

        return $this->success($result);
    }
}

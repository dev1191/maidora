<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingChatMessage;
use App\Domain\Booking\Models\BookingConversation;
use App\Events\BookingChatMessageSent;
use App\Models\User;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

class SendBookingChatMessageAction
{
    /**
     * @param  array<int, UploadedFile>  $images
     */
    public function execute(
        BookingConversation $conversation,
        User $sender,
        ?string $body,
        array $images,
    ): BookingChatMessage {
        $attachments = [];

        try {
            foreach ($images as $image) {
                $path = $image->store("booking-chat/{$conversation->id}", 'local');

                if ($path === false) {
                    throw new RuntimeException('Unable to securely store a chat image.');
                }

                $attachments[] = [
                    'path' => $path,
                    'mime_type' => $image->getMimeType() ?? 'application/octet-stream',
                ];
            }

            $message = DB::transaction(function () use ($conversation, $sender, $body, $attachments): BookingChatMessage {
                /** @var Booking $booking */
                $booking = Booking::query()
                    ->whereKey($conversation->booking_id)
                    ->lockForUpdate()
                    ->firstOrFail();
                $activeAssignment = $booking->activeAssignment()->lockForUpdate()->first();
                $booking->setRelation('activeAssignment', $activeAssignment);

                if (
                    ! $conversation->isParticipant($sender)
                    || $booking->customer_id !== $conversation->customer_id
                    || ! $booking->isChatWritable()
                    || $activeAssignment?->worker_id !== $conversation->worker_id
                ) {
                    throw new AuthorizationException;
                }

                return $conversation->messages()->create([
                    'sender_id' => $sender->id,
                    'sender_role' => $sender->id === $conversation->customer_id ? 'customer' : 'worker',
                    'body' => $body,
                    'attachments' => $attachments === [] ? null : $attachments,
                ]);
            });
        } catch (Throwable $exception) {
            $paths = array_column($attachments, 'path');

            if ($paths !== [] && ! Storage::disk('local')->delete($paths)) {
                report(new RuntimeException('Unable to remove chat images after message persistence failed.'));
            }

            throw $exception;
        }

        BookingChatMessageSent::dispatch($message);

        return $message;
    }
}

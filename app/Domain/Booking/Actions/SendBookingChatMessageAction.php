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
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

class SendBookingChatMessageAction
{
    /**
     * @param  array<int, UploadedFile>  $images
     */
    /**
     * @param  array<int, array<string, mixed>>  $attachments
     * @param  array<int, mixed>  $images
     */
    public function execute(
        BookingConversation $conversation,
        User $sender,
        ?string $body,
        array $images,
        array $attachments = [],
        string $type = 'text',
    ): BookingChatMessage {
        $storedAttachments = [];

        try {
            $uploadedFiles = [...$attachments, ...$images];
            foreach ($uploadedFiles as $file) {
                /** @var UploadedFile $file */
                $mimeType = $file->getMimeType() ?? 'application/octet-stream';
                $extension = $file->getClientOriginalExtension() ?: 'bin';
                $path = "booking-chat/{$conversation->id}/".Str::uuid().'.'.$extension;
                $contents = $this->stripImageMetadata($file, $mimeType);

                if (! Storage::disk('local')->put($path, $contents)) {
                    throw new RuntimeException('Unable to securely store a chat attachment.');
                }

                $storedAttachments[] = [
                    'path' => $path,
                    'mime_type' => $mimeType,
                    'size' => strlen($contents),
                    'name' => $file->getClientOriginalName(),
                ];
            }

            $message = DB::transaction(function () use ($conversation, $sender, $body, $storedAttachments, $type): BookingChatMessage {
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
                    'type' => $type,
                    'body' => $body,
                    'attachments' => $storedAttachments === [] ? null : $storedAttachments,
                ]);
            });
        } catch (Throwable $exception) {
            $paths = array_column($storedAttachments, 'path');

            if ($paths !== [] && ! Storage::disk('local')->delete($paths)) {
                report(new RuntimeException('Unable to remove chat images after message persistence failed.'));
            }

            throw $exception;
        }

        BookingChatMessageSent::dispatch($message);

        return $message;
    }

    private function stripImageMetadata(UploadedFile $file, string $mimeType): string
    {
        $contents = file_get_contents($file->getRealPath());
        if (! is_string($contents) || ! function_exists('imagecreatefromstring')) {
            return $contents ?: '';
        }

        if (! in_array($mimeType, ['image/jpeg', 'image/png'], true)) {
            return $contents;
        }

        $image = @imagecreatefromstring($contents);
        if (! is_resource($image) && ! $image instanceof \GdImage) {
            return $contents;
        }

        ob_start();
        if ($mimeType === 'image/jpeg') {
            imagejpeg($image, null, 90);
        } else {
            imagepng($image);
        }
        imagedestroy($image);

        return (string) ob_get_clean();
    }
}

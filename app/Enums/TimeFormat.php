<?php

namespace App\Enums;

enum TimeFormat: string
{
    case Hour12 = 'h:i A';
    case Hour24 = 'H:i';
    case Hour12WithSeconds = 'h:i:s A';
    case Hour24WithSeconds = 'H:i:s';

    public function label(): string
    {
        return match ($this) {
            self::Hour12 => '12-hour (02:30 PM)',
            self::Hour24 => '24-hour (14:30)',
            self::Hour12WithSeconds => '12-hour with seconds (02:30:00 PM)',
            self::Hour24WithSeconds => '24-hour with seconds (14:30:00)',
        };
    }

    /**
     * @return list<array{label: string, value: string}>
     */
    public static function options(): array
    {
        return array_map(
            static fn (self $format): array => [
                'label' => $format->label(),
                'value' => $format->value,
            ],
            self::cases(),
        );
    }
}

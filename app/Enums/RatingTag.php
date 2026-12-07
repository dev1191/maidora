<?php

namespace App\Enums;

enum RatingTag: string
{
    case Punctual = 'punctual';
    case Thorough = 'thorough';
    case Polite = 'polite';
    case WellEquipped = 'well_equipped';
    case ClearInstructions = 'clear_instructions';
    case SafeEnvironment = 'safe_environment';
    case Respectful = 'respectful';

    public function label(): string
    {
        $key = "ratings.tags.{$this->value}";
        $translated = __($key);

        if ($translated !== $key) {
            return $translated;
        }

        return match ($this) {
            self::Punctual => 'Punctual',
            self::Thorough => 'Thorough',
            self::Polite => 'Polite',
            self::WellEquipped => 'Well-equipped',
            self::ClearInstructions => 'Clear instructions',
            self::SafeEnvironment => 'Safe environment',
            self::Respectful => 'Respectful',
        };
    }

    /**
     * @return list<self>
     */
    public static function forTarget(string $target): array
    {
        return match ($target) {
            'customer' => [
                self::ClearInstructions,
                self::SafeEnvironment,
                self::Respectful,
            ],
            default => [
                self::Punctual,
                self::Thorough,
                self::Polite,
                self::WellEquipped,
            ],
        };
    }
}

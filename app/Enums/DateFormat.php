<?php

namespace App\Enums;

enum DateFormat: string
{
    case Iso = 'Y-m-d';
    case DayMonthYearSlash = 'd/m/Y';
    case MonthDayYearSlash = 'm/d/Y';
    case DayMonthYearDash = 'd-m-Y';
    case ReadableShort = 'd M Y';
    case ReadableMonthFirst = 'M d, Y';

    public function label(): string
    {
        return match ($this) {
            self::Iso => 'YYYY-MM-DD (2026-12-01)',
            self::DayMonthYearSlash => 'DD/MM/YYYY (01/12/2026)',
            self::MonthDayYearSlash => 'MM/DD/YYYY (12/01/2026)',
            self::DayMonthYearDash => 'DD-MM-YYYY (01-12-2026)',
            self::ReadableShort => 'DD MMM YYYY (01 Dec 2026)',
            self::ReadableMonthFirst => 'MMM DD, YYYY (Dec 01, 2026)',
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

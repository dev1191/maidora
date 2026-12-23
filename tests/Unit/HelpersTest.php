<?php

it('maps currency codes to display symbols', function () {
    expect(currency_symbol('inr'))->toBe('₹')
        ->and(currency_symbol('NPR'))->toBe('Rs')
        ->and(currency_symbol('usd'))->toBe('$')
        ->and(currency_symbol('eur'))->toBe('€')
        ->and(currency_symbol('XYZ'))->toBe('XYZ');
});

it('formats monetary amounts with currency symbol', function () {
    // Unit context has no settings table, so position/separator fall back to
    // left / dot. Glyph symbols hug the amount; textual symbols get a space.
    expect(format_money(1250.5, 'inr'))->toBe('₹1,250.50')
        ->and(format_money('99', 'usd'))->toBe('$99.00')
        ->and(format_money(1250.5, 'npr'))->toBe('Rs 1,250.50');
});

it('calculates haversine distance in meters', function () {
    $distance = haversine_distance_meters(27.7172, 85.3240, 27.7172, 85.3240);
    $nearby = haversine_distance_meters(27.7172, 85.3240, 27.7262, 85.3240);

    expect($distance)->toBe(0)
        ->and($nearby)->toBeGreaterThan(950)
        ->and($nearby)->toBeLessThan(1050);
});

it('normalizes and masks phone numbers', function () {
    expect(normalize_phone('98410-01122'))->toBe('+9779841001122')
        ->and(normalize_phone('09841001122'))->toBe('+9779841001122')
        ->and(normalize_phone('+977 9841001122'))->toBe('+9779841001122')
        ->and(mask_phone('+9779841001122'))->toBe('+977******1122')
        ->and(mask_phone(null))->toBeNull();
});

it('generates formatted booking codes', function () {
    $code = booking_code('BK');

    expect($code)->toMatch('/^BK-\d{8}-[A-Z0-9]{6}$/');
});

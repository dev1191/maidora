import { usePage } from '@inertiajs/react';

export type CurrencyConfig = {
    code: string;
    symbol: string;
    position: 'left' | 'right';
    decimalSeparator: 'dot' | 'comma';
};

const DEFAULT_CURRENCY: CurrencyConfig = {
    code: 'INR',
    symbol: '₹',
    position: 'left',
    decimalSeparator: 'dot',
};

/**
 * Format a monetary amount using the platform currency settings.
 * Mirrors the backend format_money() helper so server- and client-rendered
 * amounts match exactly.
 */
export function formatCurrencyAmount(
    amount: number,
    config: CurrencyConfig = DEFAULT_CURRENCY,
): string {
    const numeric = Number.isFinite(amount) ? amount : 0;
    const useComma = config.decimalSeparator === 'comma';

    // en-US grouping yields 1,250.50 (comma thousands, dot decimal).
    let formatted = numeric.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    if (useComma) {
        // en-US yields 1,250.50; the comma-decimal format is 1.250,50.
        const [intPart, decPart] = formatted.split('.');
        formatted = `${intPart.replace(/,/g, '.')},${decPart}`;
    }

    // Textual symbols and raw codes (Rs, AED) get a space; glyph symbols
    // (₹ $ € £) hug the amount.
    const symbol = config.symbol || DEFAULT_CURRENCY.symbol;
    const spacer = /[a-zA-Z]/.test(symbol) ? ' ' : '';

    return config.position === 'right'
        ? `${formatted}${spacer}${symbol}`
        : `${symbol}${spacer}${formatted}`;
}

/**
 * Returns a currency formatter bound to the platform settings shared through
 * Inertia (see HandleInertiaRequests).
 */
export function useCurrencyFormat(): (amount: number) => string {
    const { currency } = usePage().props;
    const config: CurrencyConfig = {
        ...DEFAULT_CURRENCY,
        ...(currency ?? {}),
    };

    return (amount: number): string => formatCurrencyAmount(amount, config);
}

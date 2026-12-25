<?php

use Dedoc\Scramble\Http\Middleware\RestrictedDocsAccess;
use Dedoc\Scramble\OpenApiVersion;

return [
    /*
     * Which routes to document. String or array form; use Scramble::routes() for custom selection.
     *
     * 'api_path' => [
     *     'include' => 'api',
     *     'exclude' => ['api/internal'],
     * ],
     *
     * Without *, patterns match path segments (api matches api and api/users, not apiary).
     * With *, Str::is is used (e.g. api/v*).
     *
     * One static include → default server is /{include} and paths are stripped (/users).
     * Multiple includes or wildcards → server defaults to / and paths stay full (/api/users).
     * Override with `servers`, or use Scramble::registerApi() for separate bases.
     */
    'api_path' => 'api',

    /*
     * Your API domain. By default, app domain is used. This is also a part of the default API routes
     * matcher, so when implementing your own, make sure you use this config if needed.
     */
    'api_domain' => null,

    /*
     * The path where your OpenAPI specification will be exported.
     */
    'export_path' => 'api.json',

    /*
     * Cache configuration for the generated OpenAPI document.
     *
     * Use `scramble:cache` to warm the cache and `scramble:clear` to invalidate it.
     */
    'cache' => [
        'key' => 'scramble.openapi',
        'store' => 'file',
    ],

    /*
     * OpenAPI version of the resulting document.
     */
    'openapi_version' => OpenApiVersion::V3_1,

    'info' => [
        /*
         * API version.
         */
        'version' => env('API_VERSION', '0.0.1'),

        /*
         * Description rendered on the home page of the API documentation (`/docs/api`).
         */
        'description' => <<<'MD'
## Flutter Integration Flows

### 1. Customer App Flow
1. **Auth (Mobile + OTP):** `POST /api/v1/auth/register/customer` (new user) or `POST /api/v1/auth/otp/request` → `POST /api/v1/auth/otp/verify` (login) → `POST /api/v1/auth/logout`.
2. **Profile, Devices & Notifications:** `GET/PATCH/DELETE /api/v1/me` (accepts optional `reasons`/`reason_note` on delete), `GET/POST/DELETE /api/v1/devices`, `GET /api/v1/notifications`, `POST /api/v1/notifications/read-all`, `POST /api/v1/notifications/{notification}/read`.
3. **Home, Zone & Packs:** `GET /api/v1/home`, `GET /api/v1/instant/quote`, `GET /api/v1/offers/starter-pack`, `GET /api/v1/zones/check`, `GET /api/v1/packs`, `POST /api/v1/packs/{pack}/purchase`, `GET /api/v1/me/packs`.
4. **Address & Home Profile:** `GET/POST /api/v1/addresses` (returns `home_profile` and `suggested_duration_minutes`), `PATCH/DELETE /api/v1/addresses/{address}`, `PATCH /api/v1/addresses/{address}/home-profile`.
5. **Promotions & Referrals:** `GET /api/v1/campaigns`, `GET /api/v1/campaigns/{campaign}`, `POST /api/v1/coupons/validate`, `GET /api/v1/referrals`.
6. **Quote & Booking (Option A — duration-based):** `GET /api/v1/bookings/slots?zone_id=&duration_minutes=&date=` → `POST /api/v1/bookings/quote` (`duration_minutes` or `service_package_id`, optional `preferred_worker_id`) → `POST /api/v1/bookings` → `GET /api/v1/bookings` / `GET /api/v1/bookings/{booking}` / `cancel` / `reschedule` / `POST /api/v1/bookings/{booking}/alternative` (`action: accept|cancel`).
7. **Payment & Credits:** `GET /api/v1/payment-gateways` → `POST /api/v1/payments/checkout` → `GET /api/v1/payments/{payment}` / `POST /api/v1/payments/{payment}/retry`, `GET /api/v1/customer/credits`.
8. **Live Tracking & Active Service:** `GET /api/v1/bookings/{booking}/tracking`, `POST /api/v1/bookings/{booking}/coming` (optional `message`), `GET /api/v1/bookings/{booking}/extend-options`, `POST /api/v1/bookings/{booking}/extend` (`pay_with: pack|card|wallet|cash`), `POST /api/v1/bookings/{booking}/tip`, `GET /api/v1/workers/{worker}/verification-certificate`.
9. **Post-Service, Support & Favorites:** `GET /api/v1/rating-tags`, `POST /api/v1/bookings/{booking}/rating`, `POST /api/v1/bookings/{booking}/issues`, `GET /api/v1/support/tickets` / `show` / `messages`, `GET /api/v1/favorites/workers`, `POST/DELETE /api/v1/workers/{worker}/favorite`, `GET /api/v1/bookings/{booking}/invoice`.

### 2. Worker App Flow
1. **Auth (Mobile + OTP):** `POST /api/v1/auth/register/worker` (new worker) or `POST /api/v1/auth/otp/request` → `POST /api/v1/auth/otp/verify` (login) → `POST /api/v1/auth/logout`, `DELETE /api/v1/worker/account`.
2. **Onboarding & KYC:** `POST /api/v1/worker/profile` → `GET /api/v1/worker/profile/status` → `POST /api/v1/worker/documents` → `GET/PATCH /api/v1/worker/services`.
3. **Today, Attendance & Leave:** `GET /api/v1/worker/today`, `GET /api/v1/worker/attendance?month=YYYY-MM`, `POST /api/v1/worker/attendance/check-in` (`latitude`/`longitude`), `GET/POST /api/v1/worker/attendance/rules`, `GET/POST /api/v1/worker/leave`, `GET/PATCH /api/v1/worker/availability` (`instant_enabled`), `POST /api/v1/worker/location`.
4. **Job Execution:** `GET /api/v1/worker/offers` (`accept`/`decline`) → `GET /api/v1/worker/jobs` → `arrived` → `start` (Check-in OTP) → `complete` (Check-out OTP) → `rate-customer`, `POST /api/v1/worker/bookings/{booking}/release` (optional `reason`), `GET /api/v1/worker/regulars` (aggregated customer summary, no OTPs).
5. **Safety, Earnings & Performance:** `POST /api/v1/worker/sos`, `GET /api/v1/worker/earnings` / `summary` / `payouts`, `GET /api/v1/worker/statements/{date}`, `GET /api/v1/worker/ratings`, `GET /api/v1/worker/issues/{issue}`, `GET /api/v1/worker/performance`, `GET /api/v1/worker/bonus-progress`, `GET /api/v1/worker/red-cards`.
MD,
    ],

    'ui' => [
        'title' => null,
    ],

    /*
     * Load Scramble's development tools on documentation pages. An explicit
     * SCRAMBLE_DEV_TOOLS value takes precedence over APP_DEBUG.
     */
    'dev_tools' => [
        'enabled' => env('SCRAMBLE_DEV_TOOLS', env('APP_DEBUG', false)),
    ],

    'renderer' => 'elements',

    'renderers' => [
        /*
         * Stoplight Elements config options: https://docs.stoplight.io/docs/elements/b074dc47b2826-elements-configuration-options
         */
        'elements' => [
            'view' => 'scramble::docs',
            'theme' => 'light',
            'hideTryIt' => false,
            'hideSchemas' => false,
            'logo' => '',
            'tryItCredentialsPolicy' => 'include',
            'layout' => 'responsive',
            'router' => 'hash',
        ],
        /*
         * Scalar API reference config options: https://scalar.com/products/api-references/configuration
         */
        'scalar' => [
            'view' => 'scramble::scalar',
            'cdn' => 'https://cdn.jsdelivr.net/npm/@scalar/api-reference',
            'theme' => 'laravel',
            'proxyUrl' => 'https://proxy.scalar.com',
            'darkMode' => false,
            'showDeveloperTools' => 'never',
            'agent' => ['disabled' => true],
            'credentials' => 'include',
        ],
        'fabric' => [
            'view' => 'scramble::fabric',
        ],
    ],

    /*
     * The list of servers of the API. By default, when `null`, server URL will be created from
     * `scramble.api_path` and `scramble.api_domain` config variables. When providing an array, you
     * will need to specify the local server URL manually (if needed).
     *
     * Example of non-default config (final URLs are generated using Laravel `url` helper):
     *
     * ```php
     * 'servers' => [
     *     'Live' => 'api',
     *     'Prod' => 'https://scramble.dedoc.co/api',
     * ],
     * ```
     */
    'servers' => null,

    /**
     * Determines how Scramble stores the descriptions of enum cases.
     * Available options:
     * - 'description' – Case descriptions are stored as the enum schema's description using table formatting.
     * - 'extension' – Case descriptions are stored in the `x-enumDescriptions` enum schema extension.
     *
     *    @see https://redocly.com/docs-legacy/api-reference-docs/specification-extensions/x-enum-descriptions
     * - false - Case descriptions are ignored.
     */
    'enum_cases_description_strategy' => 'description',

    /**
     * Determines how Scramble stores the names of enum cases.
     * Available options:
     * - 'names' – Case names are stored in the `x-enumNames` enum schema extension.
     * - 'varnames' - Case names are stored in the `x-enum-varnames` enum schema extension.
     * - false - Case names are not stored.
     */
    'enum_cases_names_strategy' => false,

    /**
     * Whether to generate descriptions for enum cases that have no PHPDoc comment from name.
     * Available options:
     * - 'title' - Case names are converted to Title Case, e.g. `PendingReview`, `pendingReview` and
     *   `pending_review` all become "Pending Review".
     * - 'sentence' - Case names are converted to sentence case, e.g. `PendingReview`, `pendingReview` and
     *   `pending_review` all become "Pending review".
     * - 'as_is' - Cases names are documented as description as is.
     * - false - Case names are not stored as description.
     *
     * Where the descriptions are stored is controlled by `enum_cases_description_strategy`.
     */
    'enum_cases_auto_description_strategy' => false,

    /**
     * When Scramble encounters deep objects in query parameters, it flattens the parameters so the generated
     * OpenAPI document correctly describes the API. Flattening deep query parameters is relevant until
     * OpenAPI 3.2 is released and query string structure can be described properly.
     *
     * For example, this nested validation rule describes the object with `bar` property:
     * `['foo.bar' => ['required', 'int']]`.
     *
     * When `flatten_deep_query_parameters` is `true`, Scramble will document the parameter like so:
     * `{"name":"foo[bar]", "schema":{"type":"int"}, "required":true}`.
     *
     * When `flatten_deep_query_parameters` is `false`, Scramble will document the parameter like so:
     *  `{"name":"foo", "schema": {"type":"object", "properties":{"bar":{"type": "int"}}, "required": ["bar"]}, "required":true}`.
     */
    'flatten_deep_query_parameters' => true,

    'middleware' => [
        'web',
        RestrictedDocsAccess::class,
    ],

    'extensions' => [],

    /*
     * Automatically document API security (OpenAPI `security` / `securitySchemes`) based on route
     * middleware.
     *
     * Disabled by default. Uncomment the line below to enable `MiddlewareAuthSecurityStrategy`.
     * When at least one documented route uses middleware matching the configured patterns (by default
     * `auth` and `auth:*`), bearer auth is applied globally. Routes without matching middleware are
     * marked as public (`security: []`).
     *
     * Set to `null` explicitly to disable. If you already configure security manually via
     * `afterOpenApiGenerated` / `extendOpenApi`, keep this disabled to avoid duplicate schemes.
     *
     * Customize with a class-string or [class, options]:
     *
     * 'security_strategy' => [
     *     \Dedoc\Scramble\SecurityDocumentation\MiddlewareAuthSecurityStrategy::class,
     *     [
     *         'middleware' => ['auth', 'auth:*'],
     *         'scheme' => \Dedoc\Scramble\Support\Generator\SecurityScheme::http('bearer'),
     *     ],
     * ],
     */
    // 'security_strategy' => \Dedoc\Scramble\SecurityDocumentation\MiddlewareAuthSecurityStrategy::class,
    'security_strategy' => null,
];

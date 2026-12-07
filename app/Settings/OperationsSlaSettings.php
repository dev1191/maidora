<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class OperationsSlaSettings extends Settings
{
    public int $dispatch_searching_alert_minutes = 5;

    public int $ticket_high_priority_response_minutes = 15;

    public int $ticket_normal_response_minutes = 60;

    public int $worker_verification_review_hours = 24;

    public int $safety_issue_acknowledge_minutes = 10;

    public int $finance_exception_review_hours = 12;

    public static function group(): string
    {
        return 'operations_sla';
    }
}

<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('operations_sla.dispatch_searching_alert_minutes', 5);
        $this->migrator->add('operations_sla.ticket_high_priority_response_minutes', 15);
        $this->migrator->add('operations_sla.ticket_normal_response_minutes', 60);
        $this->migrator->add('operations_sla.worker_verification_review_hours', 24);
        $this->migrator->add('operations_sla.safety_issue_acknowledge_minutes', 10);
        $this->migrator->add('operations_sla.finance_exception_review_hours', 12);
    }
};

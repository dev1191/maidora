<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.grace_time_minutes', 10);
        $this->migrator->add('general.on_time_bonus_minor', 5000);
        $this->migrator->add('general.late_penalty_minor', 5000);
        $this->migrator->add('general.absent_penalty_minor', 20000);
        $this->migrator->add('general.late_cancel_fee_minor', 5000);
        $this->migrator->add('general.door_wait_minutes', 10);
    }

    public function down(): void
    {
        $this->migrator->delete('general.grace_time_minutes');
        $this->migrator->delete('general.on_time_bonus_minor');
        $this->migrator->delete('general.late_penalty_minor');
        $this->migrator->delete('general.absent_penalty_minor');
        $this->migrator->delete('general.late_cancel_fee_minor');
        $this->migrator->delete('general.door_wait_minutes');
    }
};

<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add(
            'general.maintenance_text',
            'We are currently undergoing scheduled maintenance. The system will be back online shortly. Thank you for your patience!',
        );
    }

    public function down(): void
    {
        $this->migrator->delete('general.maintenance_text');
    }
};

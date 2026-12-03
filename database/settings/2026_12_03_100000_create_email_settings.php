<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('email.mailer', 'smtp');
        $this->migrator->add('email.host', '');
        $this->migrator->add('email.port', 587);
        $this->migrator->add('email.username', null);
        $this->migrator->add('email.password', null);
        $this->migrator->add('email.encryption', 'tls');
        $this->migrator->add('email.from_address', 'hello@maidora.local');
        $this->migrator->add('email.from_name', 'Maidora');
        $this->migrator->add('email.api_key', null);
    }

    public function down(): void
    {
        $this->migrator->deleteIfExists('email.mailer');
        $this->migrator->deleteIfExists('email.host');
        $this->migrator->deleteIfExists('email.port');
        $this->migrator->deleteIfExists('email.username');
        $this->migrator->deleteIfExists('email.password');
        $this->migrator->deleteIfExists('email.encryption');
        $this->migrator->deleteIfExists('email.from_address');
        $this->migrator->deleteIfExists('email.from_name');
        $this->migrator->deleteIfExists('email.api_key');
    }
};

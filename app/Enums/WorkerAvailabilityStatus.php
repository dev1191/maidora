<?php

namespace App\Enums;

enum WorkerAvailabilityStatus: string
{
    case Offline = 'offline';
    case Online = 'online';
    case Busy = 'busy';
    case Paused = 'paused';
}

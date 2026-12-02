<?php

namespace App\Enums;

enum PayoutMode: string
{
    case Manual = 'manual';
    case WorkerRequested = 'worker_requested';
    case Automatic = 'automatic';
}

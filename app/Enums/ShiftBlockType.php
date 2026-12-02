<?php

namespace App\Enums;

enum ShiftBlockType: string
{
    case Break = 'break';
    case Leave = 'leave';
    case Unavailable = 'unavailable';
}

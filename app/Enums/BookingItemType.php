<?php

namespace App\Enums;

enum BookingItemType: string
{
    case Package = 'package';
    case Addon = 'addon';
}

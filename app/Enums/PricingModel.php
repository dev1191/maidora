<?php

namespace App\Enums;

enum PricingModel: string
{
    case Fixed = 'fixed';
    case Duration = 'duration';
    case Package = 'package';
}

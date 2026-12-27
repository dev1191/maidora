#!/usr/bin/env php
<?php

use Laravel\Pint\Pint;

require __DIR__.'/vendor/autoload.php';

$pint = new Pint;
echo 'Pint version: '.$pint->getVersion().PHP_EOL;

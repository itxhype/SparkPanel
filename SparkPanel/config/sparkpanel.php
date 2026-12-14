<?php

return [
    'name' => env('SPARKPANEL_NAME', 'SparkPanel'),
    'version' => '1.0.0-Yellow',
    'theme' => [
        'accent' => '#facc15',
        'background' => '#0b0d12',
        'surface' => '#141821',
        'sidebar' => true,
        'hide_external_credits' => true,
    ],
    'links' => [
        'discord' => env('SPARKPANEL_DISCORD', 'https://discord.gg/sparkhost'),
        'store' => env('SPARKPANEL_STORE', 'https://sparkhost.dpdns.org'),
    ],
];

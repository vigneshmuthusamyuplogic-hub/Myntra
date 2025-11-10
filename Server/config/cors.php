<?php

return [

    'paths' => ['api/*', 'admin/*'], // include your routes here

    'allowed_methods' => ['*'],

    'allowed_origins' => ['http://localhost:5173'], // your React dev server

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];


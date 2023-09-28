<?php

return [
    [
        "route" => "/default/contents/",
        "pattern" => "projects",
        "defaults" => [
            "type" => "project",
        ],
    ],
    [
        "route" => "/default/contents/",
        "pattern" => "news",
        "defaults" => [
            "type" => "news",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "About",
        "defaults" => [
            "id" => "cms.contents.default.about.1",
        ],
    ],
    [
        "route" => "/default/content",
        "pattern" => "contact-us",
        "defaults" => [
            "id" => "cms.contents.default.contact",
        ],
    ],
    'Contents/<id:.+>' => '/default/content',
];

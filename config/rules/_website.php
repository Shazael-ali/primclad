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
        "pattern" => "about",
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
    [
        "route" => "/default/content",
        "pattern" => "/news-details",
        "defaults" => [
            "id" => "cms.contents.default.details",
        ],
    ],
    'Contents/<id:.+>' => '/default/content',
];

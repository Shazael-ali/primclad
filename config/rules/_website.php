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
        "route" => "/default/contents/",
        "pattern" => "product",
        "defaults" => [
            "type" => "product",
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
    [
        "route" => "/default/content",
        "pattern" => "product-details",
        "defaults" => [
            "id" => "cms.contents.default.productdetails",
        ],
    ],
     'Contents/<id:.+>' => '/default/content',
];

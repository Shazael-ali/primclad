<?php

return [
    [
        "route" => "/default/content",
        "pattern" => "About",
        "defaults" => [
            "id" => "cms.contents.default.about",
        ],

    ],
    [
        "route" => "/default/contents",
        "pattern"=>"Categories/<type:.+>",
        "pattern" => "News",
        "defaults" => [
            "type" => "news",
        ],
    ],
    [
        "route" => "/default/contents",
        "pattern"=>"Categories/<type:.+>",
        "pattern" => "Projects",
        "defaults" => [
            "type" => "project",
        ],
    ],
    'Contents/<id:.+>' => '/default/content',
    
    
];

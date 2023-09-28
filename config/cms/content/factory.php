<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

//linked??
$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 117 / 188);

return $setting();

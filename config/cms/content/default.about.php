<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->max(1);
$setting->col2()->field("imageDown")->label("Image")->type("image")->prop("accept", ["images/jpg", "images/png", "image/jpeg"])->prop("aspect-ratio", 1 / 1)->prop("crop", true);
return $setting();

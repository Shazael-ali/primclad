<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col2()->field("imageT")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 1020 / 496)->prop("crop", true);

$setting->col2()->field("top")->label("Display At Top")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->local()->field("shortdesc")->label("Short Description")->type("text");

return $setting();

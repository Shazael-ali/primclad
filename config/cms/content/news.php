<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

// $setting->max(4);
// $setting->col2()->field("imageV")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 221 / 302);
// $setting->col2()->field("imageW")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 377 / 183);
$setting->col2()->field("imageT")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 1020 / 496);
$setting->col2()->field("top")->label("Display At Top")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->local()->field("shortdesc")->label("Short Description")->type("text");

return $setting();

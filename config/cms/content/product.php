<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col1()->field("prdctImag")->label("Image")->type("image")->prop("aspect-ratio", 17200 / 9080)
->prop("crop", true);
//$setting->col2()->field("top")->label("Display At Top")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

$setting->local()->field("shortdesc")->label("Short Description")->type("text");

return $setting();

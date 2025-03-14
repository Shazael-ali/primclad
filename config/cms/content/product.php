<?php

use app\lib\cms\ContentType;

$setting = new ContentType();


$setting->col1()->field("prdctImag")->label("Image")->type("image")->prop("accept", ["image/jpg", "image/jpeg", "image/png"])->prop("aspect-ratio", 600 / 350)->prop("crop", true);

$setting->col1()->field("top")->label("Display Home (Menu) 1")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");
$setting->local()->field("shortdesc")->label("Short Description")->type("text");

return $setting();

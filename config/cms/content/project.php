<?php

use app\lib\cms\ContentType;

$setting = new ContentType();

$setting->col2()->field("image")->label("Image")->type("image")->prop("accept", "images/jpg")->prop("aspect-ratio", 4 / 3);
$setting->local()->field("location")->label("Location")->type("string");
$setting->local()->field("year")->label("Year")->type("string");
$setting->local()->field("bua")->label("BUA")->type("string");
$setting->local()->field("projectValue")->label("Project Value")->type("string");
$setting->col2()->field("gallery")->label("Gallery")->type("gallery");
$setting->col2()->field("top")->label("Display At Top")->type("toggle")->prop("trueValue", "1")->prop("falseValue", "0");

return $setting();
